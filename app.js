const catalogoProductos = [
  // ================= ALIMENTOS: FRUCO & DEL HUERTO =================
  { codigo: "ALI-001", nombre: "Fruco Salsa de Tomate 1000g (Pague 800g Lleve 1000g)", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-002", nombre: "Fruco Salsa de Tomate 400g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-003", nombre: "Fruco Salsa de Tomate 190g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-004", nombre: "Fruco Mayonesa 1000g (Pague 800g Lleve 1000g)", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-005", nombre: "Fruco Mayonesa 380g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-006", nombre: "Fruco Mayonesa 190g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-007", nombre: "Fruco Salsa de Tomate 120g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-008", nombre: "Fruco Mayonesa 120g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-009", nombre: "Fruco Salsa BBQ Picante 120g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-010", nombre: "Fruco Salsa BBQ Ahumada 120g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-011", nombre: "Fruco Salsa de Tomate Caja 12 sachets x 80g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-012", nombre: "Fruco Salsa con Mostaza Caja 12 sachets x 80g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-013", nombre: "Fruco Salsa BBQ Ahumada Caja 12 sachets x 80g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-014", nombre: "Fruco Salsa Rosada Caja 12 sachets x 80g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-015", nombre: "Fruco Salsa BBQ Picante Caja 12 sachets x 80g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-016", nombre: "Fruco Mayonesa Caja 12 sachets x 80g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-017", nombre: "Fruco Mayonesa Suprema Vidrio 440g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-018", nombre: "Fruco Salsa de Tomate Vidrio 400g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-019", nombre: "Fruco Mayoajo Plástico 340g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-020", nombre: "Fruco Mayo Parrilla Plástico 330g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-021", nombre: "Fruco Salsa de Mayonesa Plástico 330g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-022", nombre: "Fruco Salsa de Tomate Plástico 330g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-023", nombre: "Fruco Salsa con Mostaza Plástico 331g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-024", nombre: "Fruco Salsa con Mostaza 200g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-025", nombre: "Fruco Mayoajo 190g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-026", nombre: "Fruco Salsa Rosada 180g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-027", nombre: "Fruco Mayo Parrilla 200g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-028", nombre: "Fruco Pasta de Tomate Lyte 180g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-029", nombre: "Fruco Salsa BBQ Artesanal 180g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-030", nombre: "Fruco Salsa de Mayonesa Lyte 380g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-031", nombre: "Fruco Mayonesa Suprema Artesanal 140g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-032", nombre: "Del Huerto Salsa de Tomate Pack del Ahorro 1kg", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-033", nombre: "Del Huerto Mayonesa Pack del Ahorro 1000g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-034", nombre: "Del Huerto Mayonesa Súper Precio 380g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-035", nombre: "Del Huerto Salsa de Tomate Súper Precio 380g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-036", nombre: "Fruco Salsa China 165ml", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-037", nombre: "Fruco Salsa Carnes 165ml", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-038", nombre: "Fruco Salsa Ají 165ml", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-039", nombre: "Fruco Salsa Soya 165ml", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-040", nombre: "Fruco Salsa Carnes 265ml", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-041", nombre: "Fruco Salsa Negra 165ml", categoria: "Alimentos", embalaje: 24 },

  // ================= ALIMENTOS: MAIZENA =================
  { codigo: "ALI-042", nombre: "Maizena Colada Vainilla 180g", categoria: "Alimentos", embalaje: 20 },
  { codigo: "ALI-043", nombre: "Maizena Fécula de Maíz 720g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-044", nombre: "Maizena Fécula de Maíz 450g (Pague 380g Lleve 450g)", categoria: "Alimentos", embalaje: 20 },
  { codigo: "ALI-045", nombre: "Maizena Fécula de Maíz 90g", categoria: "Alimentos", embalaje: 80 },
  { codigo: "ALI-046", nombre: "Maizena Colada Fresa Display 18x28g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-047", nombre: "Maizena Colada Vainilla Display 18x28g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-048", nombre: "Maizena Colada Arequipe Display 18x28g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-049", nombre: "Maizena Colada Ristra Surtida 18 sobres x 28g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-050", nombre: "Maizena Natilla Coco 300g", categoria: "Alimentos", embalaje: 20 },
  { codigo: "ALI-051", nombre: "Maizena Natilla Arequipe 300g", categoria: "Alimentos", embalaje: 20 },
  { codigo: "ALI-052", nombre: "Maizena Buñuelos 300g", categoria: "Alimentos", embalaje: 20 },
  { codigo: "ALI-053", nombre: "Maizena Natilla Milo 300g", categoria: "Alimentos", embalaje: 20 },
  { codigo: "ALI-054", nombre: "Maizena Natilla Tres Leches 300g", categoria: "Alimentos", embalaje: 20 },
  { codigo: "ALI-055", nombre: "Maizena Natilla Tradicional 300g", categoria: "Alimentos", embalaje: 20 },
  { codigo: "ALI-056", nombre: "Maizena Natilla Maracuyá 300g", categoria: "Alimentos", embalaje: 20 },

  // ================= PERSONALES Y CABELLO: REXONA =================
  { codigo: "PER-001", nombre: "Rexona Dama Tono Perfecto 72h Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-002", nombre: "Rexona Dama Bamboo & Aloe Vera 72h 2x Precio Especial", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-003", nombre: "Rexona Dama Clinical Expert Classic 3x 96h Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-004", nombre: "Rexona Men Clinical Expert Clean 3x Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-005", nombre: "Rexona Men V8 72h Aerosol 2x150ml Precio Especial", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-006", nombre: "Rexona Men Xtracool 72h Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-007", nombre: "Rexona Men Antibacterial + Invisible 72h Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-008", nombre: "Rexona Men Clinical Clean Crema 60g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-009", nombre: "Rexona Men Rolón V8 30ml", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-010", nombre: "Rexona Men Clinical Clean Crema 30g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-011", nombre: "Rexona Men Clinical Clean Sachet 8.5g", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-012", nombre: "Rexona Dama Clinical Classic Crema 60g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-013", nombre: "Rexona Dama Bamboo Rolón 30ml", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-014", nombre: "Rexona Dama Clinical Classic Crema 30g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-015", nombre: "Rexona Dama Clinical Classic Sachet 8.5g", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-016", nombre: "Rexona Men Rolón Xtra Cool 50ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-017", nombre: "Rexona Men Rolón V8 50ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-018", nombre: "Rexona Men Rolón Clinical Expert 3x 50ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-019", nombre: "Rexona Dama Rolón Powder Dry 50ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-020", nombre: "Rexona Dama Rolón Bamboo Fresh 50ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-021", nombre: "Rexona Dama Rolón Clinical Expert 3x 50ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-022", nombre: "Rexona Men Clinical Clean Crema 48g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-023", nombre: "Rexona Men Clinical Sport Strength Crema 48g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-024", nombre: "Rexona Men Xtracool Gel 113g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-025", nombre: "Rexona Men V8 Barra 45g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-026", nombre: "Rexona Men Antibacterial + Invisible Barra 50g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-027", nombre: "Rexona Dama Clinical Extra Control Crema 48g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-028", nombre: "Rexona Dama Clinical Classic Crema 48g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-029", nombre: "Rexona Dama Cotton Dry Barra 45g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-030", nombre: "Rexona Dama Powder Dry Barra 45g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-031", nombre: "Rexona Dama Bamboo & Aloe Vera Barra 50g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-032", nombre: "Rexona Efficient Talco Pies Individual 55g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-033", nombre: "Rexona Efficient Talco Pies Oferta 180g + 55g", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-034", nombre: "Rexona Efficient Talco Pies Súper Oferta 300g + 85g", categoria: "Personales y Cabello", embalaje: 12 },

  // ================= PERSONALES Y CABELLO: DOVE DESODORANTES =================
  { codigo: "PER-035", nombre: "Dove Mini Original Roll On 30ml", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-036", nombre: "Dove Mini Men Clean Comfort Roll On 30ml", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-037", nombre: "Dove Dermoaclarant Antitranspirante Crema Caja 10x8.5g", categoria: "Personales y Cabello", embalaje: 10 },
  { codigo: "PER-038", nombre: "Dove Roll On Tono Uniforme 50ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-039", nombre: "Dove Roll On Original 50ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-040", nombre: "Dove Roll On Invisible Dry 50ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-041", nombre: "Dove Men +Care Clean Comfort Oferta x2", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-042", nombre: "Dove Men +Care Invisible Dry Oferta x2", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-043", nombre: "Dove Men +Care Invisible Dry Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-044", nombre: "Dove Men +Care Cuidado Total Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-045", nombre: "Dove Dama Invisible Dry Aerosol 2x150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-046", nombre: "Dove Dama Original Aerosol 2x150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-047", nombre: "Dove Dermoaclarante Orquídea Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-048", nombre: "Dove Dermoaclarante Coco & Lotus Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-049", nombre: "Dove Dermoaclarante Caléndula Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-050", nombre: "Dove Fresh Care Granada & Verbena Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-051", nombre: "Dove Original Tamaño Económico Aerosol 250ml (145g)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-052", nombre: "Dove Fresh Care Pepino & Té Verde Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-053", nombre: "Dove Tono Uniforme Rosas & Aloe Vera Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },

  // ================= PERSONALES Y CABELLO: AXE =================
  { codigo: "PER-054", nombre: "Axe Antitranspirante 72h Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-055", nombre: "Axe Epic Fresh Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-056", nombre: "Axe Dark Temptation Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-057", nombre: "Axe Súper Oferta x2 Aerosol", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-058", nombre: "Axe Fine Fragrance Green Geranium Body Spray 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-059", nombre: "Axe Fine Fragrance Blue Lavender Body Spray 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-060", nombre: "Axe Fine Fragrance Aqua Citrus Body Spray 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-061", nombre: "Axe Fine Fragrance Peach Infusion Body Spray 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-062", nombre: "Axe Fine Fragrance Cherry Spritz Body Spray 150ml", categoria: "Personales y Cabello", embalaje: 12 },

  // ================= PERSONALES Y CABELLO: DOVE CAPILAR =================
  { codigo: "PER-063", nombre: "Dove Reconstrucción + Aminoácido Shampoo Sachet 18ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-064", nombre: "Dove Reconstrucción + Aminoácido Acondicionador Sachet 18ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-065", nombre: "Dove Hidratación + Hialuron-VIT Shampoo Sachet 18ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-066", nombre: "Dove Hidratación + Hialuron-VIT Acondicionador Sachet 18ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-067", nombre: "Dove Anticaspa Shampoo 2 en 1 Sachet 15ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-068", nombre: "Dove Hair Therapy Hidratación + Hialurónico Tratamiento 22ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-069", nombre: "Dove Reconstrucción Aminoácido Bio-Protein Shampoo 190ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-070", nombre: "Dove Dermacare Scalp Anticaspa 2 en 1 Shampoo 370ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-071", nombre: "Dove Humectación + Coco Antioxi Shampoo 370ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-072", nombre: "Dove Hidratación + Hialuron-VIT Shampoo 370ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-073", nombre: "Dove Reconstrucción + Aminoácido Shampoo 370ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-074", nombre: "Dove Nutrición + Tri-Óleos Shampoo 370ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-075", nombre: "Dove Bond Repair + Péptido Shampoo 350ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-076", nombre: "Dove Largos Fortalecidos + Biotina Acondicionador 400ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-077", nombre: "Dove Bond Intense Repair Péptido Acondicionador 250ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-078", nombre: "Dove Humectación + Coco Antioxi Acondicionador 370ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-079", nombre: "Dove Nutrición + Tri-Óleos Acondicionador 370ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-080", nombre: "Dove Hidratación + Hialuron-VIT Acondicionador 370ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-081", nombre: "Dove Reconstrucción + Aminoácido Acondicionador 370ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-082", nombre: "Dove Oferta Pack Shampoo + Acondicionador 370ml + 370ml", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-083", nombre: "Dove Oferta Pack Shampoo 370ml + Máscara 300g", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-084", nombre: "Dove Oferta Pack Completo 370ml + 370ml + 300g", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-085", nombre: "Dove Dermacare Scalp Anticaspa 2x400ml Precio Especial", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-086", nombre: "Dove Súper Acondicionador 1 Minuto 170ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-087", nombre: "Dove Máscara de Tratamiento 12% Aminoácido Complex 300g", categoria: "Personales y Cabello", embalaje: 12 },

  // ================= PERSONALES Y CABELLO: SAVITAL =================
  { codigo: "PER-088", nombre: "Savital Elixir de Romero, Biotina y Sábila Shampoo 530ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-089", nombre: "Savital Elixir de Romero, Biotina y Sábila Acondicionador 490ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-090", nombre: "Savital Elixir de Romero, Biotina y Sábila Tratamiento 300ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-091", nombre: "Savital Elixir de Romero, Biotina y Sábila Crema Peinar 275ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-092", nombre: "Savital Tratamiento Sin Enjuague Jojoba, Argán y Sábila 270ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-093", nombre: "Savital Tratamiento Sin Enjuague Fusión Herbal Niacinamida 270ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-094", nombre: "Savital Tratamiento Sin Enjuague Sachet 27ml", categoria: "Personales y Cabello", embalaje: 20 },
  { codigo: "PER-095", nombre: "Savital Fusión Herbal Niacinamida y Sábila Shampoo 510ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-096", nombre: "Savital Fusión Herbal Niacinamida y Sábila Acondicionador 490ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-097", nombre: "Savital Fusión Herbal Niacinamida y Sábila Crema Peinar 275ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-098", nombre: "Savital Aminoácidos y Sábila Shampoo 530ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-099", nombre: "Savital Aminoácidos y Sábila Acondicionador 490ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-100", nombre: "Savital Aminoácidos y Sábila Tratamiento Capilar 300ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-101", nombre: "Savital Aminoácidos y Sábila Crema para Peinar 275ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-102", nombre: "Savital Complejo Hialurónico y Sábila Shampoo 510ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-103", nombre: "Savital Complejo Hialurónico y Sábila Acondicionador 490ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-104", nombre: "Savital Complejo Hialurónico y Sábila Tratamiento Capilar 300ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-105", nombre: "Savital Complejo Hialurónico y Sábila Crema para Peinar 270ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-106", nombre: "Savital Multivitaminas y Sábila Shampoo 530ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-107", nombre: "Savital Multivitaminas y Sábila Acondicionador 490ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-108", nombre: "Savital Multivitaminas y Sábila Crema para Peinar 275ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-109", nombre: "Savital Multivitaminas y Sábila Tratamiento Capilar 300ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-110", nombre: "Savital Jojoba, Argán y Sábila Shampoo 510ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-111", nombre: "Savital Jojoba, Argán y Sábila Acondicionador 460ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-112", nombre: "Savital Jojoba, Argán y Sábila Crema para Peinar Rizos 275ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-113", nombre: "Savital Fusión Proteínas y Sábila Shampoo 700ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-114", nombre: "Savital Fusión Proteínas y Sábila Acondicionador 700ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-115", nombre: "Savital Fusión Proteínas y Sábila Crema para Peinar 300ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-116", nombre: "Savital Multióleos y Sábila Shampoo 510ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-117", nombre: "Savital Multióleos y Sábila Acondicionador 490ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-118", nombre: "Savital Multióleos y Sábila Crema para Peinar Rizos 275ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-119", nombre: "Savital Anticaspa Suavidad Increíble Té Verde Shampoo 510ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-120", nombre: "Savital Anticaspa Limpieza Refrescante Menta Shampoo 510ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-121", nombre: "Savital Shampoo Doypack Complejo Hialurónico 350ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-122", nombre: "Savital Shampoo Doypack Sérum de Aminoácidos 350ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-123", nombre: "Savital Shampoo Display 20x25ml", categoria: "Personales y Cabello", embalaje: 20 },
  { codigo: "PER-124", nombre: "Savital Acondicionador Display 20x25ml", categoria: "Personales y Cabello", embalaje: 20 },
  { codigo: "PER-125", nombre: "Savital Crema para Peinar Display 20x25ml", categoria: "Personales y Cabello", embalaje: 20 },
  { codigo: "PER-126", nombre: "Savital Tratamiento Capilar Display 12x33ml", categoria: "Personales y Cabello", embalaje: 12 },

  // ================= PERSONALES Y CABELLO: SEDAL =================
  { codigo: "PER-127", nombre: "Sedal Toque de Seda Shampoo 340ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-128", nombre: "Sedal Toque de Seda Acondicionador 250ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-129", nombre: "Sedal Toque de Seda Crema para Peinar 300ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-130", nombre: "Sedal Brillo Ceramidas Shampoo Botella", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-131", nombre: "Sedal Brillo Ceramidas Acondicionador Botella", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-132", nombre: "Sedal Brillo Ceramidas Crema para Peinar", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-133", nombre: "Sedal Rizos Definidos Shampoo Botella", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-134", nombre: "Sedal Rizos Definidos Acondicionador Botella", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-135", nombre: "Sedal Rizos Definidos Crema para Peinar", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-136", nombre: "Sedal Luminous UV Glycol-Vita C Shampoo Botella", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-137", nombre: "Sedal Luminous UV Glycol-Vita C Acondicionador Botella", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-138", nombre: "Sedal Luminous UV Glycol-Vita C Crema para Peinar", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-139", nombre: "Sedal Luminous UV Tratamiento 300g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-140", nombre: "Sedal Toque de Seda Shampoo Sobre 24ml Display 12 und", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-141", nombre: "Sedal Luminous UV Shampoo 20ml + Acond. 8ml Display 12 und", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-142", nombre: "Sedal Keratina Shampoo Sobre 18ml Display 12 und", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-143", nombre: "Sedal Ceramidas Shampoo Sobre 18ml Display 12 und", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-144", nombre: "Sedal Toque de Seda Crema Peinar Sobre 18ml Display 12 und", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-145", nombre: "Sedal Rizos Definidos Crema Peinar Sobre 18ml Display 12 und", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-146", nombre: "Sedal Luminous UV Crema Peinar Sobre 18ml Display 12 und", categoria: "Personales y Cabello", embalaje: 12 },

  // ================= PERSONALES Y CABELLO: EGO =================
  { codigo: "PER-147", nombre: "eGo Extreme Max Gel Pote 110ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-148", nombre: "eGo Extreme Max Gel Pote 240ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-149", nombre: "eGo Extreme Max Gel Pote 500ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-150", nombre: "eGo Attraction Gel Sachet 15x25ml Caja 24 und", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-151", nombre: "eGo Essential Gel Sachet 15x25ml Caja 24 und", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-152", nombre: "eGo Ultra Intense Gel Pote 110ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-153", nombre: "eGo Ultra Intense Gel Pote 240ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-154", nombre: "eGo Ultra Intense Gel Pote 500ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-155", nombre: "eGo Ultra Intense Gel Oferta 2x240ml Caja 6 und", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-156", nombre: "eGo Vitamin Care Gel Pote 110ml", categoria: "Personales y Cabello", embalaje: 23 },
  { codigo: "PER-157", nombre: "eGo Vitamin Care Gel Pote 240ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-158", nombre: "eGo Vitamin Care Gel Pote 500ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-159", nombre: "eGo Ultra Intense Gel Sachet 15x25ml Caja 24 und", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-160", nombre: "eGo Vitamin Care Gel Sachet 15x25ml Caja 24 und", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-161", nombre: "eGo Look Definido Cera Moldeadora Pote 60ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-162", nombre: "eGo Look Definido Cera Moldeadora Pote 160ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-163", nombre: "eGo Look Definido Cera Oferta 2x160ml Caja 6 und", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-164", nombre: "eGo Look Definido Cera Ristra 10x19ml Caja 24 und", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-165", nombre: "eGo Crema para Peinar Sachet 24x18ml Caja 12 und", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-166", nombre: "eGo Crema Moldeadora Pote 265ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-167", nombre: "eGo Black Carbón Activado Shampoo 230ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-168", nombre: "eGo Fusion 2 en 1 Aloe Boost Shampoo 230ml", categoria: "Personales y Cabello", embalaje: 12 },

  // ================= PERSONALES Y CABELLO: POND'S, VASENOL, JABONES, FORTIDENT =================
  { codigo: "PER-169", nombre: "Pond's Rejuveness Crema Facial Display 10x8.5g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-170", nombre: "Pond's Clarant B3 Crema Facial Display 10x8.5g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-171", nombre: "Pond's Crema S Crema Facial Display 10x8.5g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-172", nombre: "Pond's Clarant B3 Tarro Oferta 100g + 50g", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-173", nombre: "Pond's Rejuveness Tarro Oferta 100g + 50g", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-174", nombre: "Pond's Clarant B3 Crema Facial Tubo 100g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-175", nombre: "Pond's Clarant B3 Crema Facial Tubo 45g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-176", nombre: "Pond's Rejuveness Crema Facial Tubo 45g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-177", nombre: "Pond's Rejuveness Crema Facial Tubo 100g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-178", nombre: "Pond's Crema S Crema Facial Tubo 100g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-179", nombre: "Pond's Bright Miracle Crema Facial Tubo 100g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-180", nombre: "Pond's Rejuveness Crema Básica 50g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-181", nombre: "Pond's Biohidratante Crema Básica 50g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-182", nombre: "Pond's Crema S Básica 100g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-183", nombre: "Pond's Crema C Pepino Básica 100g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-184", nombre: "Pond's Clarant B3 Piel Seca 50g / 100g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-185", nombre: "Pond's Clarant B3 Piel Grasa 50g / 100g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-186", nombre: "Pond's Bright Miracle Agua Micelar 300ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-187", nombre: "Pond's Bright Miracle Loción Dual Desmaquillante 200ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-188", nombre: "Pond's Bright Miracle Limpiador Facial 100g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-189", nombre: "Pond's UV Miracle Protector Solar FPS 50 Oil Control 40g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-190", nombre: "Pond's UV Miracle Protector Solar FPS 50 Bright 40g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-191", nombre: "Vasenol Recuperación Avanzada Crema Corporal 1L", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-192", nombre: "Vasenol Recuperación Esencial Crema Corporal 1L", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-193", nombre: "Vasenol Recuperación Esencial Crema Corporal 400ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-194", nombre: "Dove Body Love Nutrición Intensiva Crema Corporal 400ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-195", nombre: "Dove Body Love Nutrición Esencial Crema Corporal 200ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-196", nombre: "Rexona Jabón Limpieza Profunda Pack 3x110g", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-197", nombre: "Rexona Jabón Avena Pack 3x110g", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-198", nombre: "Rexona Jabón Mix Pack 6x110g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-199", nombre: "Rexona Jabón Bamboo & Aloe Pack 3x110g", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-200", nombre: "Rexona Jabón Limpieza Profunda Barra Individual 110g", categoria: "Personales y Cabello", embalaje: 48 },
  { codigo: "PER-201", nombre: "Dove Jabón Original Pack 3x90g", categoria: "Personales y Cabello", embalaje: 16 },
  { codigo: "PER-202", nombre: "Dove Jabón Revitalizante Pack 3x90g", categoria: "Personales y Cabello", embalaje: 16 },
  { codigo: "PER-203", nombre: "Dove Jabón Antibacterial Cuida & Protege Pack 3x90g", categoria: "Personales y Cabello", embalaje: 16 },
  { codigo: "PER-204", nombre: "Dove Jabón Coco y Jazmín Pack 3x90g", categoria: "Personales y Cabello", embalaje: 16 },
  { codigo: "PER-205", nombre: "Dove Jabón Original Barra Individual 90g", categoria: "Personales y Cabello", embalaje: 48 },
  { codigo: "PER-206", nombre: "Dove Jabón Coco y Jazmín Barra Individual 90g", categoria: "Personales y Cabello", embalaje: 48 },
  { codigo: "PER-207", nombre: "Dove Jabón Mix Pack 4x90g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-208", nombre: "Baby Dove Jabón Humectación Enriquecida Pack 3x75g", categoria: "Personales y Cabello", embalaje: 16 },
  { codigo: "PER-209", nombre: "Baby Dove Jabón Líquido 200ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-210", nombre: "Baby Dove Jabón Humectación Sensible Pack 3x75g", categoria: "Personales y Cabello", embalaje: 16 },
  { codigo: "PER-211", nombre: "Fortident Cuatriacción Crema Dental 76g", categoria: "Personales y Cabello", embalaje: 72 },
  { codigo: "PER-212", nombre: "Fortident Blanqueadora Bicarbonato Crema Dental 76g", categoria: "Personales y Cabello", embalaje: 72 },
  { codigo: "PER-213", nombre: "Fortident Limpieza Profunda Crema Dental 76g", categoria: "Personales y Cabello", embalaje: 72 },
  { codigo: "PER-214", nombre: "Fortident Total Protect Crema Dental 76g", categoria: "Personales y Cabello", embalaje: 72 },
  { codigo: "PER-215", nombre: "Fortident Blanqueadora Econopack x3", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-216", nombre: "Fortident Cuatriacción Econopack x3", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-217", nombre: "Fortident Limpieza Profunda Econopack x3", categoria: "Personales y Cabello", embalaje: 12 },

  // ================= ASEO: 3D, FAB, AROMATEL, LAVOMATIC, VEL ROSITA, COCO VARELA, BARRIGÓN, PURO =================
  { codigo: "ASE-001", nombre: "3D Multiusos Explosión Cítrica Detergente Polvo 3kg", categoria: "Aseo", embalaje: 4 },
  { codigo: "ASE-002", nombre: "3D Multiusos Explosión Cítrica Detergente Polvo 2kg", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-003", nombre: "3D Multiusos Explosión Cítrica Detergente Polvo 1kg", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-004", nombre: "3D Multiusos Explosión Cítrica Detergente Polvo 500g", categoria: "Aseo", embalaje: 22 },
  { codigo: "ASE-005", nombre: "3D Multiusos Explosión Cítrica Detergente Polvo 250g", categoria: "Aseo", embalaje: 24 },
  { codigo: "ASE-006", nombre: "3D Multiusos Explosión Cítrica Detergente Polvo 125g", categoria: "Aseo", embalaje: 96 },
  { codigo: "ASE-007", nombre: "3D Lavanda y Flores Detergente Polvo 3kg", categoria: "Aseo", embalaje: 4 },
  { codigo: "ASE-008", nombre: "3D Lavanda y Flores Detergente Polvo 2kg", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-009", nombre: "3D Lavanda y Flores Detergente Polvo 1kg", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-010", nombre: "3D Lavanda y Flores Detergente Polvo 500g", categoria: "Aseo", embalaje: 22 },
  { codigo: "ASE-011", nombre: "3D Lavanda y Flores Detergente Polvo 250g", categoria: "Aseo", embalaje: 24 },
  { codigo: "ASE-012", nombre: "3D Lavanda y Flores Detergente Polvo 125g", categoria: "Aseo", embalaje: 96 },
  { codigo: "ASE-013", nombre: "3D Manzana Detergente Polvo 3kg", categoria: "Aseo", embalaje: 4 },
  { codigo: "ASE-014", nombre: "3D Manzana Detergente Polvo 2kg", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-015", nombre: "3D Manzana Detergente Polvo 1kg", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-016", nombre: "3D Manzana Detergente Polvo 500g", categoria: "Aseo", embalaje: 22 },
  { codigo: "ASE-017", nombre: "3D Detergente Líquido Botella 1L", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-018", nombre: "3D Detergente Líquido Doypack 1.8L (1.5L)", categoria: "Aseo", embalaje: 8 },
  { codigo: "ASE-019", nombre: "3D Detergente Líquido Botella 2L", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-020", nombre: "3D Detergente Líquido Botella 4L", categoria: "Aseo", embalaje: 4 },
  { codigo: "ASE-021", nombre: "Fab Ultra Flash Detergente Polvo 5kg", categoria: "Aseo", embalaje: 3 },
  { codigo: "ASE-022", nombre: "Fab Ultra Flash Detergente Polvo 4kg", categoria: "Aseo", embalaje: 4 },
  { codigo: "ASE-023", nombre: "Fab Ultra Flash Detergente Polvo 3kg", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-024", nombre: "Fab Ultra Flash Detergente Polvo 2kg", categoria: "Aseo", embalaje: 8 },
  { codigo: "ASE-025", nombre: "Fab Ultra Flash Detergente Polvo 1kg", categoria: "Aseo", embalaje: 18 },
  { codigo: "ASE-026", nombre: "Fab Ultra Flash Detergente Polvo 700g", categoria: "Aseo", embalaje: 18 },
  { codigo: "ASE-027", nombre: "Fab Ultra Flash Detergente Polvo 450g", categoria: "Aseo", embalaje: 30 },
  { codigo: "ASE-028", nombre: "Fab Ultra Flash Detergente Polvo 225g", categoria: "Aseo", embalaje: 64 },
  { codigo: "ASE-029", nombre: "Fab Ultra Flash Detergente Polvo 100g", categoria: "Aseo", embalaje: 112 },
  { codigo: "ASE-030", nombre: "Fab Ultra Flash Detergente Líquido Doypack 300ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-031", nombre: "Fab Ultra Flash Detergente Líquido Doypack 900ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-032", nombre: "Fab Ultra Flash Detergente Líquido Doypack 1.3L", categoria: "Aseo", embalaje: 5 },
  { codigo: "ASE-033", nombre: "Fab Ultra Flash Detergente Líquido Doypack 1.8L", categoria: "Aseo", embalaje: 8 },
  { codigo: "ASE-034", nombre: "Fab Ultra Flash Vibra Color Líquido 1.8L", categoria: "Aseo", embalaje: 8 },
  { codigo: "ASE-035", nombre: "Fab Ultra Flash Líquido Concentrado Doypack 330ml", categoria: "Aseo", embalaje: 2 },
  { codigo: "ASE-036", nombre: "Fab Ultra Flash Vibra Color Botella 3L", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-037", nombre: "Aromatel Suavizante Floral 900ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-038", nombre: "Aromatel Suavizante Frambuesa y Flor de Cerezo 900ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-039", nombre: "Aromatel Suavizante Manzana y Gardenia 900ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-040", nombre: "Aromatel Suavizante Floral 2500ml", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-041", nombre: "Aromatel Suavizante Mandarina y Flor de Loto 2500ml", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-042", nombre: "Aromatel Suavizante Manzana y Gardenia 2500ml", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-043", nombre: "Aromatel Líquido Floral 1.8L", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-044", nombre: "Aromatel Líquido Floral 4L", categoria: "Aseo", embalaje: 4 },
  { codigo: "ASE-045", nombre: "Aromatel Mega Pack Frambuesa y Flor de Cerezo 420ml", categoria: "Aseo", embalaje: 24 },
  { codigo: "ASE-046", nombre: "Aromatel Mega Pack Floral 420ml", categoria: "Aseo", embalaje: 24 },
  { codigo: "ASE-047", nombre: "Aromatel Mega Pack Manzana y Gardenia 420ml", categoria: "Aseo", embalaje: 24 },
  { codigo: "ASE-048", nombre: "Aromatel Mega Pack Mandarina y Flor de Loto 420ml", categoria: "Aseo", embalaje: 24 },
  { codigo: "ASE-049", nombre: "Aromatel Doypack Floral 900ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-050", nombre: "Aromatel Doypack Floral 1.3L", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-051", nombre: "Lavomatic Detergente Líquido Doypack 1.3L", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-052", nombre: "Lavomatic Detergente Líquido Doypack 1.8L", categoria: "Aseo", embalaje: 8 },
  { codigo: "ASE-053", nombre: "Vel Rosita Jabón Barra Individual 180g", categoria: "Aseo", embalaje: 25 },
  { codigo: "ASE-054", nombre: "Vel Rosita Jabón Barra Pack 3x180g", categoria: "Aseo", embalaje: 24 },
  { codigo: "ASE-055", nombre: "Vel Rosita Detergente Líquido Doypack 300ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-056", nombre: "Vel Rosita Detergente Líquido Doypack 900ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-057", nombre: "Vel Rosita Detergente Líquido Doypack 1.8L", categoria: "Aseo", embalaje: 8 },
  { codigo: "ASE-058", nombre: "Vel Rosita Detergente Líquido Botella 3L", categoria: "Aseo", embalaje: 3 },
  { codigo: "ASE-059", nombre: "Coco Varela Jabón Barra Individual 180g", categoria: "Aseo", embalaje: 25 },
  { codigo: "ASE-060", nombre: "Coco Varela Jabón Barra Pack 3x300g", categoria: "Aseo", embalaje: 10 },
  { codigo: "ASE-061", nombre: "Coco Varela Detergente Líquido Doypack 300ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-062", nombre: "Coco Varela Detergente Líquido Doypack 900ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-063", nombre: "Coco Varela Detergente Líquido Doypack 1.8L", categoria: "Aseo", embalaje: 8 },
  { codigo: "ASE-064", nombre: "Coco Varela Detergente Líquido Botella 3L", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-065", nombre: "Barrigón Jabón Barra Pack 2x400g", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-066", nombre: "Puro Fuerza Azul Jabón Barra 360g", categoria: "Aseo", embalaje: 25 },
  { codigo: "ASE-067", nombre: "Puro Fuerza Azul Jabón Barra 320g", categoria: "Aseo", embalaje: 25 },
  { codigo: "ASE-068", nombre: "Puro Fuerza Azul Jabón Barra 180g", categoria: "Aseo", embalaje: 25 },
  { codigo: "ASE-069", nombre: "Puro Fuerza Azul Jabón Barra Pack 3x215g", categoria: "Aseo", embalaje: 24 },
  { codigo: "ASE-070", nombre: "Fab Multiusos Jabón Barra Limón 200g", categoria: "Aseo", embalaje: 48 },
  { codigo: "ASE-071", nombre: "Fab Multiusos Jabón Barra Floral 300g", categoria: "Aseo", embalaje: 48 },
  { codigo: "ASE-072", nombre: "Fab Multiusos Jabón Barra Limón 300g", categoria: "Aseo", embalaje: 48 }
];

const CLIENTES_INICIALES = [
  "JUAN DAVID LOPEZ PARRA",
  "JESUS JHONATAN DIAZ CONTRERAS",
  "ALBA LUZ QUIROGA DIAZ",
  "ANGELA TRUJILLO RODRGUEZ",
  "NESTOR IVAN LOPEZ CUAITARILLA",
  "LISVEN JULIANA MORA",
  "LOURDEZ GUZMAN ALZATE",
  "EMILSE MEDINA GUZMAN GUZMAN",
  "JHON JAIRO CANON CORREDOR",
  "MARTHA LUCIA TRIANA ROJAS",
  "NELFFIS SANTOS YATE",
  "GRISELDA CUELLAR"
];

const EMPRESA = "UNIVENTAS DEL CAQUETÁ - UNILEVER";
const ASESOR = "Edinson Andres polo";
const ZONA = "Sur";
const WHATSAPP_UNIVENTAS = "573228103836";
const LIMITE_CHARS_FRAGMENTO = 3200;
const CLAVE_STOCK_SEGURIDAD = "930201";

const STORAGE_KEY = "inventario_bodega_v4";
const PORTADA_KEY = "inventario_bodega_portada_v4";
const STOCKS_CLIENTES_KEY = "inventario_bodega_stocks_clientes_v1";
const CLIENTES_LISTA_KEY = "inventario_bodega_clientes_lista_v1";

let conteo = {};
let datosPortada = { negocio: "", bodeguero: "", telCliente: "" };
let stocksPorCliente = {};
let clientesRegistrados = [...CLIENTES_INICIALES];
let stockDesbloqueado = false;

function normalizarClaveCliente(nombre) {
  return String(nombre || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

try {
  conteo = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  datosPortada = JSON.parse(localStorage.getItem(PORTADA_KEY)) || {
    negocio: "",
    bodeguero: "",
    telCliente: ""
  };
  stocksPorCliente = JSON.parse(localStorage.getItem(STOCKS_CLIENTES_KEY)) || {};
  const guardadosClientes = JSON.parse(localStorage.getItem(CLIENTES_LISTA_KEY));
  if (Array.isArray(guardadosClientes) && guardadosClientes.length > 0) {
    clientesRegistrados = Array.from(new Set([...CLIENTES_INICIALES, ...guardadosClientes]));
  }
} catch (err) {
  conteo = {};
  datosPortada = { negocio: "", bodeguero: "", telCliente: "" };
  stocksPorCliente = {};
  clientesRegistrados = [...CLIENTES_INICIALES];
}

const listaInventario = document.getElementById("listaInventario");
const buscador = document.getElementById("buscador");
const filtroCategoria = document.getElementById("filtroCategoria");
const soloContados = document.getElementById("soloContados");
const btnLimpiar = document.getElementById("btnLimpiar");
const btnWhatsapp = document.getElementById("btnWhatsapp");
const btnWhatsappCliente = document.getElementById("btnWhatsappCliente");
const btnExcel = document.getElementById("btnExcel");
const inputNegocio = document.getElementById("nombreNegocio");
const inputBodeguero = document.getElementById("nombreBodeguero");
const inputTelCliente = document.getElementById("whatsappCliente");
const fechaActualEl = document.getElementById("fechaActual");

function guardarStocksClientes() {
  try {
    localStorage.setItem(STOCKS_CLIENTES_KEY, JSON.stringify(stocksPorCliente));
    localStorage.setItem(CLIENTES_LISTA_KEY, JSON.stringify(clientesRegistrados));
  } catch (e) {}
}

function registrarClienteSiNoExiste(nombreRaw) {
  const limpio = String(nombreRaw || "").trim();
  if (!limpio) return;
  const clave = normalizarClaveCliente(limpio);
  const yaExiste = clientesRegistrados.some((c) => normalizarClaveCliente(c) === clave);
  if (!yaExiste) {
    clientesRegistrados.push(limpio);
    guardarStocksClientes();
    poblarDatalistClientes();
  }
}

function obtenerStockConfigurado(codigo) {
  const nombreNegocio = inputNegocio ? inputNegocio.value.trim() : "";
  const clave = normalizarClaveCliente(nombreNegocio);
  if (!clave || !stocksPorCliente[clave]) return 0;
  return Math.max(0, Number(stocksPorCliente[clave][codigo]) || 0);
}

function establecerStockConfigurado(codigo, valorStock) {
  const nombreNegocio = inputNegocio ? inputNegocio.value.trim() : "";
  const clave = normalizarClaveCliente(nombreNegocio);
  if (!clave) return;

  registrarClienteSiNoExiste(nombreNegocio);
  if (!stocksPorCliente[clave]) {
    stocksPorCliente[clave] = {};
  }

  const limpio = Math.max(0, parseInt(valorStock, 10) || 0);
  if (limpio > 0) {
    stocksPorCliente[clave][codigo] = limpio;
  } else {
    delete stocksPorCliente[clave][codigo];
  }
  guardarStocksClientes();
}

function calcularSugeridoAutomatico(stockMeta, totalUnidades) {
  const meta = Math.max(0, Number(stockMeta) || 0);
  if (meta <= 0) return 0;
  return meta - (Number(totalUnidades) || 0);
}

function formatearSugeridoConSigno(valor) {
  const num = Number(valor) || 0;
  if (num > 0) return `+${num}`;
  return String(num);
}

function parsearNumeroConSigno(raw) {
  const limpio = String(raw ?? "").trim().replace(/\s+/g, "");
  if (!limpio || limpio === "+" || limpio === "-") return 0;
  const parsed = parseInt(limpio, 10);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function aplicarEstiloSemaforoSugerido(inputEl, valorSugerido) {
  if (!inputEl) return;
  const num = Number(valorSugerido) || 0;

  if (num > 0) {
    inputEl.value = `+${num}`;
    inputEl.style.color = "#15803d";
    inputEl.style.background = "#f0fdf4";
    inputEl.style.borderColor = "#16a34a";
    inputEl.style.fontWeight = "700";
  } else if (num < 0) {
    inputEl.value = String(num);
    inputEl.style.color = "#b91c1c";
    inputEl.style.background = "#fef2f2";
    inputEl.style.borderColor = "#dc2626";
    inputEl.style.fontWeight = "700";
  } else {
    inputEl.value = "0";
    inputEl.style.color = "";
    inputEl.style.background = "";
    inputEl.style.borderColor = "";
    inputEl.style.fontWeight = "";
  }
}

function aplicarEstadoBloqueoEnInputsStock() {
  const inputsStock = document.querySelectorAll(".stock-input");
  inputsStock.forEach((inp) => {
    inp.disabled = !stockDesbloqueado;
    inp.readOnly = !stockDesbloqueado;
    if (stockDesbloqueado) {
      inp.style.background = "#ffffff";
      inp.style.color = "#0f172a";
      inp.style.cursor = "text";
      inp.style.borderColor = "#14467a";
    } else {
      inp.style.background = "#f1f5f9";
      inp.style.color = "#475569";
      inp.style.cursor = "not-allowed";
      inp.style.borderColor = "";
    }
  });

  const btnFijo = document.getElementById("btnSeguridadStockFijo");
  if (btnFijo) {
    btnFijo.textContent = stockDesbloqueado ? "Bloquear Stock" : "Desbloquear Stock";
    btnFijo.style.background = stockDesbloqueado ? "#991b1b" : "#14467a";
  }
}

function abrirModalClaveStock() {
  if (stockDesbloqueado) {
    stockDesbloqueado = false;
    actualizarIndicadorPerfilCliente();
    renderizarLista();
    return;
  }

  let modal = document.getElementById("modalClaveStock");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "modalClaveStock";
    modal.style.cssText =
      "position:fixed;inset:0;background:rgba(15,23,42,0.65);z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px;";

    modal.innerHTML = `
      <div style="background:#ffffff;color:#0f172a;width:100%;max-width:340px;border-radius:14px;padding:18px;box-shadow:0 12px 30px rgba(0,0,0,0.35);">
        <h3 style="margin:0 0 8px 0;font-size:16px;color:#14467a;">Clave de Stock de Inventario</h3>
        <p style="margin:0 0 12px 0;font-size:13px;color:#475569;">Ingresa el código de seguridad para modificar los topes de Stock.</p>
        <input
          type="password"
          inputmode="numeric"
          id="inputClaveStockModal"
          placeholder="Código de seguridad"
          style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:16px;margin-bottom:12px;"
        />
        <div id="errorClaveStockModal" style="color:#b91c1c;font-size:12px;min-height:16px;margin-bottom:8px;"></div>
        <div style="display:flex;gap:8px;justify-content:flex-end;">
          <button type="button" id="btnCancelarClaveStock" style="padding:8px 14px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;border-radius:8px;font-size:13px;cursor:pointer;">Cancelar</button>
          <button type="button" id="btnConfirmarClaveStock" style="padding:8px 14px;border:none;background:#14467a;color:#ffffff;border-radius:8px;font-size:13px;font-weight:bold;cursor:pointer;">Desbloquear</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const cerrar = () => {
      modal.style.display = "none";
      const errEl = document.getElementById("errorClaveStockModal");
      if (errEl) errEl.textContent = "";
    };

    const validar = () => {
      const inp = document.getElementById("inputClaveStockModal");
      const errEl = document.getElementById("errorClaveStockModal");
      const valorIngresado = inp ? String(inp.value).trim() : "";
      if (valorIngresado === CLAVE_STOCK_SEGURIDAD) {
        stockDesbloqueado = true;
        cerrar();
        actualizarIndicadorPerfilCliente();
        renderizarLista();
      } else if (errEl) {
        errEl.textContent = "Código incorrecto. Intenta de nuevo.";
      }
    };

    document.getElementById("btnCancelarClaveStock").addEventListener("click", cerrar);
    document.getElementById("btnConfirmarClaveStock").addEventListener("click", validar);
    document.getElementById("inputClaveStockModal").addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") validar();
    });
  }

  const inpClave = document.getElementById("inputClaveStockModal");
  const errClave = document.getElementById("errorClaveStockModal");
  if (errClave) errClave.textContent = "";
  if (inpClave) {
    inpClave.value = "";
    modal.style.display = "flex";
    setTimeout(() => inpClave.focus(), 50);
  } else {
    modal.style.display = "flex";
  }
}

function crearBotonSeguridadFijo() {
  if (document.getElementById("btnSeguridadStockFijo")) return;
  const btn = document.createElement("button");
  btn.id = "btnSeguridadStockFijo";
  btn.type = "button";
  btn.textContent = stockDesbloqueado ? "Bloquear Stock" : "Desbloquear Stock";
  btn.style.cssText =
    "position:fixed;bottom:14px;right:14px;z-index:9998;padding:10px 14px;border:none;border-radius:10px;background:#14467a;color:#ffffff;font-weight:bold;font-size:12px;box-shadow:0 4px 14px rgba(0,0,0,0.28);cursor:pointer;";
  btn.addEventListener("click", abrirModalClaveStock);
  document.body.appendChild(btn);
}

function actualizarIndicadorPerfilCliente() {
  crearBotonSeguridadFijo();
  if (!inputNegocio) {
    aplicarEstadoBloqueoEnInputsStock();
    return;
  }

  let badge = document.getElementById("estadoPerfilStock");
  if (!badge) {
    badge = document.createElement("div");
    badge.id = "estadoPerfilStock";
    badge.style.cssText =
      "margin-top:6px;padding:7px 10px;border-radius:8px;font-size:12px;background:#eef6ff;color:#14467a;border:1px solid #c6e0fc;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;";
    inputNegocio.insertAdjacentElement("afterend", badge);
  }

  const nombre = inputNegocio.value.trim();
  const clave = normalizarClaveCliente(nombre);
  let estadoTexto = "";

  if (!clave) {
    estadoTexto = `Stock por cliente: escribe o elige un cliente (${clientesRegistrados.length} registrados).`;
  } else {
    const mapa = stocksPorCliente[clave] || {};
    const refsConStock = Object.keys(mapa).filter((k) => Number(mapa[k]) > 0).length;
    const coincideRegistrado = clientesRegistrados.some((c) => normalizarClaveCliente(c) === clave);

    if (refsConStock > 0) {
      estadoTexto = `<strong>Stock activo:</strong> ${nombre} (${refsConStock} referencias con stock cargado)`;
    } else if (coincideRegistrado) {
      estadoTexto = `<strong>Cliente registrado:</strong> ${nombre} — stock sin topes asignados aún.`;
    } else {
      estadoTexto = `<strong>Nuevo negocio:</strong> ${nombre}`;
    }
  }

  const candadoLabel = stockDesbloqueado ? "Bloquear Stock" : "Desbloquear Stock";
  const candadoColor = stockDesbloqueado ? "#991b1b" : "#14467a";

  badge.innerHTML = `
    <span>${estadoTexto}</span>
    <span style="display:flex;gap:6px;flex-wrap:wrap;">
      <button type="button" id="btnToggleStock" style="border:none;background:${candadoColor};color:#fff;padding:4px 8px;border-radius:6px;font-size:11px;cursor:pointer;">${candadoLabel}</button>
      <button type="button" id="btnRespaldarStocks" style="border:none;background:#1e3a5f;color:#fff;padding:4px 8px;border-radius:6px;font-size:11px;cursor:pointer;">Respaldar stocks</button>
    </span>
  `;

  const btnToggle = document.getElementById("btnToggleStock");
  if (btnToggle) {
    btnToggle.addEventListener("click", abrirModalClaveStock);
  }

  const btnRespaldo = document.getElementById("btnRespaldarStocks");
  if (btnRespaldo) {
    btnRespaldo.addEventListener("click", respaldarStocksClientes);
  }

  aplicarEstadoBloqueoEnInputsStock();
}

function respaldarStocksClientes() {
  const payload = {
    exportadoEn: new Date().toISOString(),
    clientes: clientesRegistrados,
    stocksPorCliente
  };
  const texto = JSON.stringify(payload, null, 2);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(texto).then(
      () => alert("Respaldo de stocks copiado al portapapeles. Pégalo en una nota o archivo para guardarlo."),
      () => prompt("Copia este respaldo de stocks:", texto)
    );
  } else {
    prompt("Copia este respaldo de stocks:", texto);
  }
}

function poblarDatalistClientes() {
  if (!inputNegocio) return;
  let dl = document.getElementById("listaClientesSugeridos");
  if (!dl) {
    dl = document.createElement("datalist");
    dl.id = "listaClientesSugeridos";
    document.body.appendChild(dl);
  }
  inputNegocio.setAttribute("list", "listaClientesSugeridos");
  dl.innerHTML = clientesRegistrados
    .map((nombre) => `<option value="${nombre.replace(/"/g, "&quot;")}"></option>`)
    .join("");
}

function obtenerFechaTexto() {
  return new Date().toLocaleString("es-CO", {
    dateStyle: "medium",
    timeStyle: "short"
  });
}

function normalizarTelefonoColombia(raw) {
  const digits = String(raw || "").replace(/\D+/g, "");
  if (!digits) return "";
  if (digits.startsWith("57") && digits.length >= 12) return digits;
  if (digits.length === 10) return "57" + digits;
  return digits;
}

function inicializarPortada() {
  poblarDatalistClientes();
  if (fechaActualEl) fechaActualEl.textContent = obtenerFechaTexto();
  if (inputNegocio) inputNegocio.value = datosPortada.negocio || "";
  if (inputBodeguero) inputBodeguero.value = datosPortada.bodeguero || "";
  if (inputTelCliente) inputTelCliente.value = datosPortada.telCliente || "";
  actualizarIndicadorPerfilCliente();

  const guardarPortada = () => {
    datosPortada = {
      negocio: inputNegocio ? inputNegocio.value.trim() : "",
      bodeguero: inputBodeguero ? inputBodeguero.value.trim() : "",
      telCliente: inputTelCliente ? inputTelCliente.value.trim() : ""
    };
    try {
      localStorage.setItem(PORTADA_KEY, JSON.stringify(datosPortada));
    } catch (e) {}
    actualizarIndicadorPerfilCliente();
  };

  if (inputNegocio) {
    inputNegocio.addEventListener("input", () => {
      guardarPortada();
      renderizarLista();
    });
    inputNegocio.addEventListener("change", () => {
      if (inputNegocio.value.trim()) {
        registrarClienteSiNoExiste(inputNegocio.value.trim());
      }
      guardarPortada();
      renderizarLista();
    });
  }
  if (inputBodeguero) inputBodeguero.addEventListener("input", guardarPortada);
  if (inputTelCliente) inputTelCliente.addEventListener("input", guardarPortada);
}

function guardarEstado() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conteo));
  } catch (e) {}
}

function obtenerCantidad(codigo) {
  const reg = conteo[codigo] || {};
  return {
    pacas: Number(reg.pacas) || 0,
    unidades: Number(reg.unidades) || 0,
    sugerido: Number(reg.sugerido) || 0,
    sugeridoManual: Boolean(reg.sugeridoManual)
  };
}

function tieneActividad(cant, stockMeta = 0) {
  return cant.pacas > 0 || cant.unidades > 0 || cant.sugerido !== 0 || stockMeta > 0;
}

function obtenerItemsActivos() {
  const items = [];
  catalogoProductos.forEach((prod) => {
    const { pacas, unidades, sugerido } = obtenerCantidad(prod.codigo);
    const stockMeta = obtenerStockConfigurado(prod.codigo);
    const totalUnidades = pacas * prod.embalaje + unidades;
    if (pacas > 0 || unidades > 0 || sugerido !== 0) {
      items.push({
        ...prod,
        pacas,
        unidades,
        totalUnidades,
        stockMeta,
        sugerido
      });
    }
  });
  return items;
}

function renderizarLista() {
  const texto = buscador ? buscador.value.trim().toLowerCase() : "";
  const catSeleccionada = filtroCategoria ? filtroCategoria.value : "TODAS";
  const filtrarSoloContados = soloContados ? soloContados.checked : false;

  const filtrados = catalogoProductos.filter((prod) => {
    const cant = obtenerCantidad(prod.codigo);
    const stockMeta = obtenerStockConfigurado(prod.codigo);
    const coincideTexto =
      prod.codigo.toLowerCase().includes(texto) ||
      prod.nombre.toLowerCase().includes(texto);
    const coincideCategoria =
      catSeleccionada === "TODAS" || prod.categoria === catSeleccionada;
    const coincideContado = !filtrarSoloContados || tieneActividad(cant, stockMeta);
    return coincideTexto && coincideCategoria && coincideContado;
  });

  const contadorVisibles = document.getElementById("contadorVisibles");
  if (contadorVisibles) contadorVisibles.textContent = filtrados.length;

  listaInventario.innerHTML = "";

  filtrados.forEach((prod) => {
    const cant = obtenerCantidad(prod.codigo);
    const stockMeta = obtenerStockConfigurado(prod.codigo);
    const totalUnidadesFila = cant.pacas * prod.embalaje + cant.unidades;

    let sugeridoVisible = cant.sugerido;
    if (stockMeta > 0 && !cant.sugeridoManual) {
      sugeridoVisible = calcularSugeridoAutomatico(stockMeta, totalUnidadesFila);
    }

    const activa = totalUnidadesFila > 0 || sugeridoVisible !== 0 || stockMeta > 0;
    const atributoBloqueoStock = stockDesbloqueado ? "" : "disabled readonly";

    const card = document.createElement("article");
    card.className = "prod-card" + (activa ? " con-stock" : "");

    card.innerHTML = `
      <div class="prod-top">
        <span class="prod-codigo">${prod.codigo} · Embalaje x caja: ${prod.embalaje} und.</span>
        <span class="prod-cat">${prod.categoria}</span>
      </div>
      <div class="prod-nombre">${prod.nombre}</div>
      <div class="prod-inputs">
        <div class="input-box">
          <label for="pacas-${prod.codigo}">Pacas / Cajas</label>
          <input
            type="number"
            min="0"
            inputmode="numeric"
            id="pacas-${prod.codigo}"
            class="qty-input"
            data-codigo="${prod.codigo}"
            data-tipo="pacas"
            value="${cant.pacas || ""}"
            placeholder="0"
          />
        </div>
        <div class="input-box">
          <label for="unid-${prod.codigo}">Unidades</label>
          <input
            type="number"
            min="0"
            inputmode="numeric"
            id="unid-${prod.codigo}"
            class="qty-input"
            data-codigo="${prod.codigo}"
            data-tipo="unidades"
            value="${cant.unidades || ""}"
            placeholder="0"
          />
        </div>
        <div class="total-box">
          <span>Total Unid.</span>
          <strong id="total-${prod.codigo}">${totalUnidadesFila}</strong>
        </div>
        <div class="input-box stock-box">
          <label for="stock-${prod.codigo}">Stock ${stockDesbloqueado ? "" : "🔒"}</label>
          <input
            type="number"
            min="0"
            inputmode="numeric"
            id="stock-${prod.codigo}"
            class="stock-input"
            data-codigo="${prod.codigo}"
            data-tipo="stock"
            value="${stockMeta || ""}"
            placeholder="0"
            ${atributoBloqueoStock}
          />
        </div>
        <div class="input-box sugerido-box">
          <label for="sug-${prod.codigo}">Sugerido</label>
          <input
            type="text"
            inputmode="tel"
            id="sug-${prod.codigo}"
            class="sug-input"
            data-codigo="${prod.codigo}"
            data-tipo="sugerido"
            value="${formatearSugeridoConSigno(sugeridoVisible)}"
            placeholder="0"
          />
        </div>
      </div>
    `;

    listaInventario.appendChild(card);
    const inputSugCreado = card.querySelector(`#sug-${prod.codigo}`);
    aplicarEstiloSemaforoSugerido(inputSugCreado, sugeridoVisible);
  });

  aplicarEstadoBloqueoEnInputsStock();
  actualizarTotalesGlobales();
}

function actualizarTotalesGlobales() {
  const activos = obtenerItemsActivos();
  let globalPacas = 0;
  let globalUnidades = 0;
  let globalSugerido = 0;

  activos.forEach((item) => {
    globalPacas += item.pacas;
    globalUnidades += item.unidades;
    globalSugerido += item.sugerido;
  });

  const elRef = document.getElementById("totalReferencias");
  const elPac = document.getElementById("totalPacas");
  const elUni = document.getElementById("totalUnidades");
  const elSug = document.getElementById("totalSugerido");

  if (elRef) elRef.textContent = activos.length;
  if (elPac) elPac.textContent = globalPacas;
  if (elUni) elUni.textContent = globalUnidades;
  if (elSug) elSug.textContent = formatearSugeridoConSigno(globalSugerido);
}

function construirFragmentosWhatsapp(esParaCliente) {
  const activos = obtenerItemsActivos();
  if (activos.length === 0) {
    alert("Primero ingresa inventario o sugerido en al menos una referencia.");
    return null;
  }

  const negocio = (inputNegocio && inputNegocio.value.trim()) || "No especificado";
  const bodeguero = (inputBodeguero && inputBodeguero.value.trim()) || "No especificado";
  const fecha = obtenerFechaTexto();

  let totalPacas = 0;
  let totalSueltas = 0;
  let totalGeneralUnidades = 0;
  let totalSugerido = 0;

  const lineasDetalle = activos.map((item) => {
    totalPacas += item.pacas;
    totalSueltas += item.unidades;
    totalGeneralUnidades += item.totalUnidades;
    totalSugerido += item.sugerido;
    const sugTexto = formatearSugeridoConSigno(item.sugerido);
    return `• ${item.nombre}\n  Inv: ${item.pacas} cajas + ${item.unidades} unid = *${item.totalUnidades} unid.* | *Sugerido: ${sugTexto}*`;
  });

  const titulo = esParaCliente
    ? `*COPIA DE INVENTARIO Y SUGERIDO - CLIENTE*`
    : `*INVENTARIO Y SUGERIDO EN BODEGA*`;

  const encabezadoBase = [
    titulo,
    `*Empresa:* ${EMPRESA}`,
    `*Asesor:* ${ASESOR}`,
    `*Zona:* ${ZONA}`,
    `*Negocio:* ${negocio}`,
    `*Bodeguero / Jefe de sección:* ${bodeguero}`,
    `*Fecha:* ${fecha}`
  ];

  const pie = [
    `----------------------------`,
    `*Referencias activas:* ${activos.length}`,
    `*Total Pacas/Cajas:* ${totalPacas}`,
    `*Total Unidades sueltas:* ${totalSueltas}`,
    `*TOTAL INVENTARIO UNID.:* *${totalGeneralUnidades}*`,
    `*TOTAL SUGERIDO:* ${formatearSugeridoConSigno(totalSugerido)}`
  ].join("\n");

  const gruposLineas = [];
  let grupoActual = [];
  let longitudActual = encabezadoBase.join("\n").length + 60;

  lineasDetalle.forEach((linea) => {
    const extra = linea.length + 1;
    if (grupoActual.length > 0 && longitudActual + extra > LIMITE_CHARS_FRAGMENTO) {
      gruposLineas.push(grupoActual);
      grupoActual = [linea];
      longitudActual = encabezadoBase.join("\n").length + 60 + extra;
    } else {
      grupoActual.push(linea);
      longitudActual += extra;
    }
  });

  if (grupoActual.length > 0) {
    gruposLineas.push(grupoActual);
  }

  const totalPartes = gruposLineas.length;

  return gruposLineas.map((bloque, idx) => {
    const parteNum = idx + 1;
    const etiquetaParte = totalPartes > 1 ? `*Parte ${parteNum} de ${totalPartes}*` : null;
    const enc = [
      ...encabezadoBase,
      ...(etiquetaParte ? [etiquetaParte] : []),
      `----------------------------`
    ].join("\n");

    const cierre =
      parteNum === totalPartes
        ? pie
        : `----------------------------\n*Continúa en Parte ${parteNum + 1} de ${totalPartes}...*`;

    return [enc, ...bloque, cierre].join("\n");
  });
}

function despacharFragmentosWhatsapp(telefonoDestino, fragmentos) {
  if (!fragmentos || fragmentos.length === 0) return;

  if (fragmentos.length === 1) {
    window.location.href = `https://wa.me/${telefonoDestino}?text=${encodeURIComponent(fragmentos[0])}`;
    return;
  }

  alert(
    `El inventario es extenso y se dividió en ${fragmentos.length} partes para WhatsApp. Se abrirá la Parte 1; al volver aquí podrás enviar las siguientes partes.`
  );

  let indice = 0;
  const enviarSiguiente = () => {
    const url = `https://wa.me/${telefonoDestino}?text=${encodeURIComponent(fragmentos[indice])}`;
    indice += 1;

    if (indice < fragmentos.length) {
      window.open(url, "_blank");
      setTimeout(() => {
        if (confirm(`¿Deseas abrir la Parte ${indice + 1} de ${fragmentos.length} ahora?`)) {
          enviarSiguiente();
        }
      }, 600);
    } else {
      window.location.href = url;
    }
  };

  enviarSiguiente();
}

function enviarWhatsappUniventas() {
  const fragmentos = construirFragmentosWhatsapp(false);
  if (!fragmentos) return;
  despacharFragmentosWhatsapp(WHATSAPP_UNIVENTAS, fragmentos);
}

function enviarWhatsappCliente() {
  const numeroRaw = inputTelCliente ? inputTelCliente.value.trim() : "";
  const numeroLimpio = normalizarTelefonoColombia(numeroRaw);

  if (!numeroLimpio || numeroLimpio.length < 10) {
    alert("Escribe el número de WhatsApp del cliente en la portada para enviarle su copia.");
    if (inputTelCliente) inputTelCliente.focus();
    return;
  }

  const fragmentos = construirFragmentosWhatsapp(true);
  if (!fragmentos) return;
  despacharFragmentosWhatsapp(numeroLimpio, fragmentos);
}

function escaparCsv(valor) {
  const str = String(valor ?? "").replace(/"/g, '""');
  return `"${str}"`;
}

function exportarAExcel() {
  const activos = obtenerItemsActivos();
  if (activos.length === 0) {
    alert("No hay referencias con inventario o sugerido para exportar a Excel.");
    return;
  }

  const negocio = (inputNegocio && inputNegocio.value.trim()) || "No especificado";
  const bodeguero = (inputBodeguero && inputBodeguero.value.trim()) || "No especificado";
  const telCliente = (inputTelCliente && inputTelCliente.value.trim()) || "No especificado";
  const fecha = obtenerFechaTexto();

  let totalPacas = 0;
  let totalSueltas = 0;
  let totalGeneral = 0;
  let totalSugerido = 0;

  const filas = [
    [escaparCsv("EMPRESA"), escaparCsv(EMPRESA)],
    [escaparCsv("ASESOR"), escaparCsv(ASESOR)],
    [escaparCsv("ZONA"), escaparCsv(ZONA)],
    [escaparCsv("NOMBRE DEL NEGOCIO"), escaparCsv(negocio)],
    [escaparCsv("BODEGUERO / JEFE DE SECCIÓN"), escaparCsv(bodeguero)],
    [escaparCsv("WHATSAPP CLIENTE"), escaparCsv(telCliente)],
    [escaparCsv("FECHA"), escaparCsv(fecha)],
    [],
    [
      escaparCsv("Código"),
      escaparCsv("Producto"),
      escaparCsv("Categoría"),
      escaparCsv("Embalaje x caja"),
      escaparCsv("Pacas / Cajas"),
      escaparCsv("Unidades"),
      escaparCsv("Total Unidades"),
      escaparCsv("Stock"),
      escaparCsv("Sugerido")
    ]
  ];

  activos.forEach((item) => {
    totalPacas += item.pacas;
    totalSueltas += item.unidades;
    totalGeneral += item.totalUnidades;
    totalSugerido += item.sugerido;
    filas.push([
      escaparCsv(item.codigo),
      escaparCsv(item.nombre),
      escaparCsv(item.categoria),
      escaparCsv(item.embalaje),
      escaparCsv(item.pacas),
      escaparCsv(item.unidades),
      escaparCsv(item.totalUnidades),
      escaparCsv(item.stockMeta),
      escaparCsv(formatearSugeridoConSigno(item.sugerido))
    ]);
  });

  filas.push([]);
  filas.push([
    escaparCsv("TOTAL GENERAL"),
    escaparCsv(`${activos.length} referencias`),
    escaparCsv(""),
    escaparCsv(""),
    escaparCsv(totalPacas),
    escaparCsv(totalSueltas),
    escaparCsv(totalGeneral),
    escaparCsv(""),
    escaparCsv(formatearSugeridoConSigno(totalSugerido))
  ]);

  const csvContenido = "\uFEFF" + filas.map((r) => r.join(";")).join("\r\n");
  const blob = new Blob([csvContenido], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const enlace = document.createElement("a");
  const nombreLimpio = negocio
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, "_")
    .replace(/^_|_$/g, "");
  enlace.href = url;
  enlace.setAttribute(
    "download",
    `inventario_sugerido_${nombreLimpio || "bodega"}_${new Date().toISOString().slice(0, 10)}.csv`
  );
  enlace.style.display = "none";
  document.body.appendChild(enlace);
  enlace.click();

  setTimeout(() => {
    document.body.removeChild(enlace);
    URL.revokeObjectURL(url);
  }, 1500);
}

listaInventario.addEventListener("input", (e) => {
  const esQty = e.target.classList.contains("qty-input");
  const esStock = e.target.classList.contains("stock-input");
  const esSug = e.target.classList.contains("sug-input");
  if (!esQty && !esStock && !esSug) return;

  const codigo = e.target.dataset.codigo;
  const prod = catalogoProductos.find((p) => p.codigo === codigo);
  if (!prod) return;

  if (esStock) {
    const valor = Math.max(0, parseInt(e.target.value, 10) || 0);
    if (!stockDesbloqueado) {
      e.target.value = obtenerStockConfigurado(codigo) || "";
      return;
    }

    if (!inputNegocio || !inputNegocio.value.trim()) {
      alert("Primero escribe o selecciona el nombre del negocio para guardar su Stock.");
      e.target.value = "";
      if (inputNegocio) inputNegocio.focus();
      return;
    }

    establecerStockConfigurado(codigo, valor);
    actualizarIndicadorPerfilCliente();

    const actual = obtenerCantidad(codigo);
    const totalFila = actual.pacas * prod.embalaje + actual.unidades;
    const inputSug = document.getElementById(`sug-${codigo}`);

    if (valor > 0) {
      const nuevoSug = calcularSugeridoAutomatico(valor, totalFila);
      conteo[codigo] = {
        ...(conteo[codigo] || { pacas: 0, unidades: 0 }),
        sugerido: nuevoSug,
        sugeridoManual: false
      };
      aplicarEstiloSemaforoSugerido(inputSug, nuevoSug);
    } else if (conteo[codigo]) {
      conteo[codigo].sugeridoManual = false;
      conteo[codigo].sugerido = 0;
      aplicarEstiloSemaforoSugerido(inputSug, 0);
    }

    guardarEstado();
    const tarjeta = e.target.closest(".prod-card");
    const sugActual = conteo[codigo] ? conteo[codigo].sugerido : 0;
    if (tarjeta) {
      tarjeta.classList.toggle("con-stock", totalFila > 0 || sugActual !== 0 || valor > 0);
    }
    actualizarTotalesGlobales();
    return;
  }

  if (!conteo[codigo]) {
    conteo[codigo] = { pacas: 0, unidades: 0, sugerido: 0, sugeridoManual: false };
  }

  if (esSug) {
    const crudo = String(e.target.value || "").trim();
    if (crudo === "" || crudo === "+" || crudo === "-") {
      return;
    }
    const valorSug = parsearNumeroConSigno(crudo);
    conteo[codigo].sugerido = valorSug;
    conteo[codigo].sugeridoManual = true;
    aplicarEstiloSemaforoSugerido(e.target, valorSug);
  } else {
    const tipo = e.target.dataset.tipo;
    const valor = Math.max(0, parseInt(e.target.value, 10) || 0);
    conteo[codigo][tipo] = valor;
    const stockMeta = obtenerStockConfigurado(codigo);
    const totalFila =
      (Number(conteo[codigo].pacas) || 0) * prod.embalaje +
      (Number(conteo[codigo].unidades) || 0);

    const celdaTotal = document.getElementById(`total-${codigo}`);
    if (celdaTotal) celdaTotal.textContent = totalFila;

    if (stockMeta > 0 && !conteo[codigo].sugeridoManual) {
      const nuevoSug = calcularSugeridoAutomatico(stockMeta, totalFila);
      conteo[codigo].sugerido = nuevoSug;
      const inputSug = document.getElementById(`sug-${codigo}`);
      aplicarEstiloSemaforoSugerido(inputSug, nuevoSug);
    }
  }

  const actual = obtenerCantidad(codigo);
  const stockMeta = obtenerStockConfigurado(codigo);
  if (!tieneActividad(actual, 0)) {
    delete conteo[codigo];
  }

  guardarEstado();

  const totalFila = actual.pacas * prod.embalaje + actual.unidades;
  const tarjeta = e.target.closest(".prod-card");
  if (tarjeta) {
    tarjeta.classList.toggle("con-stock", totalFila > 0 || actual.sugerido !== 0 || stockMeta > 0);
  }

  actualizarTotalesGlobales();
});

listaInventario.addEventListener("blur", (e) => {
  if (!e.target.classList.contains("sug-input")) return;
  const codigo = e.target.dataset.codigo;
  const actual = obtenerCantidad(codigo);
  aplicarEstiloSemaforoSugerido(e.target, actual.sugerido);
}, true);

if (buscador) buscador.addEventListener("input", renderizarLista);
if (filtroCategoria) filtroCategoria.addEventListener("change", renderizarLista);
if (soloContados) soloContados.addEventListener("change", renderizarLista);
if (btnWhatsapp) btnWhatsapp.addEventListener("click", enviarWhatsappUniventas);
if (btnWhatsappCliente) btnWhatsappCliente.addEventListener("click", enviarWhatsappCliente);
if (btnExcel) btnExcel.addEventListener("click", exportarAExcel);

if (btnLimpiar) {
  btnLimpiar.addEventListener("click", () => {
    if (!confirm("¿Seguro que deseas borrar el conteo y sugerido de esta visita? (El Stock guardado del cliente se conserva)")) return;
    conteo = {};
    guardarEstado();
    renderizarLista();
  });
}

inicializarPortada();
renderizarLista();
