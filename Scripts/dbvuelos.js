// Scripts/dbVuelos.js
// ========= "BASE DE DATOS" SIMULADA =========
window.vuelosNova = [
    { id: 1, codigo: "VNH1022", precio: 320, origen: "Santo Domingo (SDQ)", destino: "Miami (MIA)", clase: "Economica", fecha: "24/11/2025" },
    { id: 2, codigo: "VNH1023", precio: 345, origen: "Santo Domingo (SDQ)", destino: "Miami (MIA)", clase: "Economica", fecha: "27/11/2025" },
    { id: 3, codigo: "VNH1024", precio: 310, origen: "Santo Domingo (SDQ)", destino: "Miami (MIA)", clase: "Economica", fecha: "30/11/2025" },

    { id: 4, codigo: "VNH4501", precio: 480, origen: "Santo Domingo (SDQ)", destino: "Nueva York (JFK)", clase: "Economica", fecha: "25/11/2025" },
    { id: 5, codigo: "VNH4502", precio: 470, origen: "Santo Domingo (SDQ)", destino: "Nueva York (JFK)", clase: "Economica", fecha: "28/11/2025" },
    { id: 6, codigo: "VNH4503", precio: 520, origen: "Santo Domingo (SDQ)", destino: "Nueva York (JFK)", clase: "Economica", fecha: "01/12/2025" },

    // 6 vuelos distintos a MADRID
    { id: 7, codigo: "VNH3310", precio: 650, origen: "Santo Domingo (SDQ)", destino: "Madrid (MAD)", clase: "Negocios", fecha: "26/11/2025" },
    { id: 8, codigo: "VNH3311", precio: 670, origen: "Santo Domingo (SDQ)", destino: "Madrid (MAD)", clase: "Negocios", fecha: "29/11/2025" },
    { id: 9, codigo: "VNH3312", precio: 690, origen: "Santo Domingo (SDQ)", destino: "Madrid (MAD)", clase: "Negocios", fecha: "03/12/2025" },
    { id: 10, codigo: "VNH3313", precio: 710, origen: "Santo Domingo (SDQ)", destino: "Madrid (MAD)", clase: "Negocios", fecha: "06/12/2025" },
    { id: 11, codigo: "VNH3314", precio: 735, origen: "Santo Domingo (SDQ)", destino: "Madrid (MAD)", clase: "Negocios", fecha: "09/12/2025" },
    { id: 12, codigo: "VNH3315", precio: 760, origen: "Santo Domingo (SDQ)", destino: "Madrid (MAD)", clase: "Negocios", fecha: "12/12/2025" },

    { id: 13, codigo: "VNH8890", precio: 540, origen: "Santo Domingo (SDQ)", destino: "Panamá (PTY)", clase: "Economica", fecha: "24/11/2025" },
    { id: 14, codigo: "VNH8891", precio: 560, origen: "Santo Domingo (SDQ)", destino: "Panamá (PTY)", clase: "Economica", fecha: "28/11/2025" },

    { id: 15, codigo: "VNH2304", precio: 780, origen: "Santo Domingo (SDQ)", destino: "Buenos Aires (EZE)", clase: "Negocios", fecha: "02/12/2025" },
    { id: 16, codigo: "VNH2305", precio: 820, origen: "Santo Domingo (SDQ)", destino: "Buenos Aires (EZE)", clase: "Negocios", fecha: "09/12/2025" },

    { id: 17, codigo: "VNH4420", precio: 510, origen: "Santo Domingo (SDQ)", destino: "Ciudad de México (MEX)", clase: "Economica", fecha: "03/12/2025" },
    { id: 18, codigo: "VNH4421", precio: 530, origen: "Santo Domingo (SDQ)", destino: "Ciudad de México (MEX)", clase: "Economica", fecha: "07/12/2025" },

    { id: 19, codigo: "VNH5123", precio: 890, origen: "Santo Domingo (SDQ)", destino: "São Paulo (GRU)", clase: "Negocios", fecha: "28/11/2025" },
    { id: 20, codigo: "VNH5124", precio: 910, origen: "Santo Domingo (SDQ)", destino: "São Paulo (GRU)", clase: "Negocios", fecha: "05/12/2025" },

    // =========================
    // SANTIAGO (STI)
    // =========================

    { id: 21, codigo: "VNH7742", precio: 420, origen: "Santiago (STI)", destino: "Orlando (MCO)", clase: "Economica", fecha: "24/11/2025" },
    { id: 22, codigo: "VNH7743", precio: 450, origen: "Santiago (STI)", destino: "Orlando (MCO)", clase: "Economica", fecha: "30/11/2025" },

    { id: 23, codigo: "VNH1198", precio: 350, origen: "Santiago (STI)", destino: "Bogotá (BOG)", clase: "Economica", fecha: "25/11/2025" },
    { id: 24, codigo: "VNH1199", precio: 370, origen: "Santiago (STI)", destino: "Bogotá (BOG)", clase: "Economica", fecha: "29/11/2025" },

    { id: 25, codigo: "VNH3984", precio: 310, origen: "Santiago (STI)", destino: "San Juan (SJU)", clase: "Economica", fecha: "24/11/2025" },
    { id: 26, codigo: "VNH3985", precio: 330, origen: "Santiago (STI)", destino: "San Juan (SJU)", clase: "Economica", fecha: "02/12/2025" },

    { id: 27, codigo: "VNH6051", precio: 540, origen: "Santiago (STI)", destino: "Lima (LIM)", clase: "Economica", fecha: "01/12/2025" },
    { id: 28, codigo: "VNH6052", precio: 560, origen: "Santiago (STI)", destino: "Lima (LIM)", clase: "Economica", fecha: "06/12/2025" },

    // =========================
    // PUNTA CANA (PUJ)
    // =========================

    { id: 29, codigo: "VNH5630", precio: 920, origen: "Punta Cana (PUJ)", destino: "Toronto (YYZ)", clase: "Primera", fecha: "27/11/2025" },
    { id: 30, codigo: "VNH5631", precio: 950, origen: "Punta Cana (PUJ)", destino: "Toronto (YYZ)", clase: "Primera", fecha: "03/12/2025" },

    { id: 31, codigo: "VNH9077", precio: 1100, origen: "Punta Cana (PUJ)", destino: "París (CDG)", clase: "Primera", fecha: "28/11/2025" },
    { id: 32, codigo: "VNH9078", precio: 1150, origen: "Punta Cana (PUJ)", destino: "París (CDG)", clase: "Primera", fecha: "04/12/2025" },

    { id: 33, codigo: "VNH7210", precio: 970, origen: "Punta Cana (PUJ)", destino: "Frankfurt (FRA)", clase: "Primera", fecha: "30/11/2025" },
    { id: 34, codigo: "VNH7211", precio: 990, origen: "Punta Cana (PUJ)", destino: "Frankfurt (FRA)", clase: "Primera", fecha: "06/12/2025" },

    { id: 35, codigo: "VNH7799", precio: 760, origen: "Punta Cana (PUJ)", destino: "Barcelona (BCN)", clase: "Economica", fecha: "29/11/2025" },
    { id: 36, codigo: "VNH7800", precio: 780, origen: "Punta Cana (PUJ)", destino: "Barcelona (BCN)", clase: "Economica", fecha: "05/12/2025" },

    // =========================
    // LA ROMANA (LRM)
    // =========================

    { id: 37, codigo: "VNH6811", precio: 490, origen: "La Romana (LRM)", destino: "Atlanta (ATL)", clase: "Economica", fecha: "26/11/2025" },
    { id: 38, codigo: "VNH6812", precio: 510, origen: "La Romana (LRM)", destino: "Atlanta (ATL)", clase: "Economica", fecha: "03/12/2025" },

    { id: 39, codigo: "VNH8405", precio: 260, origen: "La Romana (LRM)", destino: "San Juan (SJU)", clase: "Economica", fecha: "25/11/2025" },
    { id: 40, codigo: "VNH8406", precio: 280, origen: "La Romana (LRM)", destino: "San Juan (SJU)", clase: "Economica", fecha: "01/12/2025" },

    // =========================
    // ADICIONALES
    // =========================

    { id: 41, codigo: "VNH9001", precio: 600, origen: "Santo Domingo (SDQ)", destino: "Toronto (YYZ)", clase: "Economica", fecha: "15/12/2025" },
    { id: 42, codigo: "VNH9002", precio: 615, origen: "Santo Domingo (SDQ)", destino: "Toronto (YYZ)", clase: "Economica", fecha: "22/12/2025" },

    { id: 43, codigo: "VNH9100", precio: 780, origen: "Santiago (STI)", destino: "Chicago (ORD)", clase: "Economica", fecha: "08/12/2025" },
    { id: 44, codigo: "VNH9101", precio: 800, origen: "Santiago (STI)", destino: "Chicago (ORD)", clase: "Economica", fecha: "15/12/2025" },

    { id: 45, codigo: "VNH9200", precio: 550, origen: "Punta Cana (PUJ)", destino: "Atlanta (ATL)", clase: "Economica", fecha: "10/12/2025" },
    { id: 46, codigo: "VNH9201", precio: 570, origen: "Punta Cana (PUJ)", destino: "Atlanta (ATL)", clase: "Economica", fecha: "17/12/2025" },

    { id: 47, codigo: "VNH9300", precio: 460, origen: "La Romana (LRM)", destino: "Orlando (MCO)", clase: "Economica", fecha: "12/12/2025" },
    { id: 48, codigo: "VNH9301", precio: 480, origen: "La Romana (LRM)", destino: "Orlando (MCO)", clase: "Economica", fecha: "20/12/2025" },

    { id: 49, codigo: "VNH1027", precio: 330, origen: "Santo Domingo (SDQ)", destino: "Miami (MIA)", clase: "Economica", fecha: "15/12/2025" },
    { id: 50, codigo: "VNH1028", precio: 310, origen: "Santo Domingo (SDQ)", destino: "Miami (MIA)", clase: "Economica", fecha: "22/12/2025" },

    { id: 51, codigo: "VNH4505", precio: 510, origen: "Santo Domingo (SDQ)", destino: "Nueva York (JFK)", clase: "Economica", fecha: "14/12/2025" },
    { id: 52, codigo: "VNH4506", precio: 495, origen: "Santo Domingo (SDQ)", destino: "Nueva York (JFK)", clase: "Economica", fecha: "20/12/2025" },

    { id: 53, codigo: "VNH1378", precio: 625, origen: "Santo Domingo (SDQ)", destino: "Houston (IAH)", clase: "Economica", fecha: "10/12/2025" },
    { id: 54, codigo: "VNH1379", precio: 640, origen: "Santo Domingo (SDQ)", destino: "Houston (IAH)", clase: "Economica", fecha: "18/12/2025" },

    { id: 55, codigo: "VNH5089", precio: 600, origen: "Santo Domingo (SDQ)", destino: "Washington D.C. (IAD)", clase: "Economica", fecha: "12/12/2025" },
    { id: 56, codigo: "VNH5090", precio: 580, origen: "Santo Domingo (SDQ)", destino: "Washington D.C. (IAD)", clase: "Economica", fecha: "19/12/2025" },

    { id: 57, codigo: "VNH6903", precio: 660, origen: "Santo Domingo (SDQ)", destino: "Las Vegas (LAS)", clase: "Economica", fecha: "14/12/2025" },
    { id: 58, codigo: "VNH6904", precio: 640, origen: "Santo Domingo (SDQ)", destino: "Las Vegas (LAS)", clase: "Economica", fecha: "21/12/2025" },

    { id: 59, codigo: "VNH5000", precio: 720, origen: "Punta Cana (PUJ)", destino: "Los Ángeles (LAX)", clase: "Economica", fecha: "18/12/2025" },
    { id: 60, codigo: "VNH5001", precio: 745, origen: "Punta Cana (PUJ)", destino: "Los Ángeles (LAX)", clase: "Economica", fecha: "27/12/2025" },
    { id: 61, codigo: "VNH5002", precio: 715, origen: "Punta Cana (PUJ)", destino: "Los Ángeles (LAX)", clase: "Economica", fecha: "03/01/2026" },

    { id: 62, codigo: "VNH6000", precio: 820, origen: "Santo Domingo (SDQ)", destino: "Tokio (HND)", clase: "Primera", fecha: "28/12/2025" },
    { id: 63, codigo: "VNH6001", precio: 840, origen: "Santo Domingo (SDQ)", destino: "Tokio (HND)", clase: "Primera", fecha: "05/01/2026" },

    { id: 64, codigo: "VNH7000", precio: 790, origen: "La Romana (LRM)", destino: "Toronto (YYZ)", clase: "Economica", fecha: "08/12/2025" },
    { id: 65, codigo: "VNH7001", precio: 810, origen: "La Romana (LRM)", destino: "Toronto (YYZ)", clase: "Economica", fecha: "14/12/2025" }
];
