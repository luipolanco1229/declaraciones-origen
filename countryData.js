/*
  countryData.js
  ----------------
  This file contains the editable data structure for each country.
  Add or modify entries here to change the options, short descriptions,
  and detailed information displayed in the app.
*/

window.countryInfo = {
  COL: {
    name: "Colombia",
    summary: "Información general sobre las Declaraciones Juramentadas de Origen de Colombia.",
    options: [
      {
        id: "origen",
        title: "Declaración de Origen",
        summary: "Explica el procedimiento de declarar el origen de bienes colombianos.",
        details: "En Colombia, la Declaración Juramentada de Origen se usa para certificar el origen de las mercancías exportadas. Incluye datos del exportador, país de destino, y la descripción del producto."
      },
      {
        id: "normativa",
        title: "Normativa aplicable",
        summary: "Describe la normativa colombiana vigente sobre origen.",
        details: "La regulación se basa en el Código Aduanero Nacional y los acuerdos comerciales internacionales. Los exportadores deben cumplir con las reglas de origen específicas del país de destino."
      }
    ]
  },
  BRA: {
    name: "Brasil",
    summary: "Información del Acuerdo de Complementación Económica No. 72 del MERCOSUR con Colombia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo MERCOSUR-Colombia.",
        details: "Acuerdo de Complementación Económica No. 72 entre los Estados Partes del MERCOSUR y la República de Colombia."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con los criterios de origen del ACE 72.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_2_1_B_Mercosur_ACE_72_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del MERCOSUR (ACE 72)</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del ACE 72.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_2_3_1_B_Mercosur_ACE_72_Anexo_IV_Regimen_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del MERCOSUR (ACE 72)</a>."
      },
      {
        id: "reo",
        title: "REO",
        summary: "Enlace general a los requisitos de elegibilidad de origen de la DIAN.",
        details: "Cada país cuenta con un REO específico; visita las normativas de la DIAN para mayor claridad. <a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Paginas/DocumentosOrigen.aspx#collapse3\" target=\"_blank\" rel=\"noopener noreferrer\">Ver REO del MERCOSUR</a>."
      }
    ]
  },
  ARG: {
    name: "Argentina",
    summary: "Información del Acuerdo de Complementación Económica No. 72 entre MERCOSUR y Colombia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo MERCOSUR-Colombia.",
        details: "Acuerdo de Complementación Económica No. 72 entre los Estados Partes del MERCOSUR y la República de Colombia."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con los criterios de origen del ACE 72.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_2_1_B_Mercosur_ACE_72_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del MERCOSUR (ACE 72)</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del ACE 72.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_2_3_1_B_Mercosur_ACE_72_Anexo_IV_Regimen_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del MERCOSUR (ACE 72)</a>."
      },
      {
        id: "reo",
        title: "REO",
        summary: "Enlace general a los requisitos de elegibilidad de origen de la DIAN.",
        details: "Cada país cuenta con un REO específico; visita las normativas de la DIAN para mayor claridad. <a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Paginas/DocumentosOrigen.aspx#collapse3\" target=\"_blank\" rel=\"noopener noreferrer\">Ver REO del MERCOSUR</a>."
      }
    ]
  },
  PRY: {
    name: "Paraguay",
    summary: "Información del Acuerdo de Complementación Económica No. 72 entre MERCOSUR y Colombia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo MERCOSUR-Colombia.",
        details: "Acuerdo de Complementación Económica No. 72 entre los Estados Partes del MERCOSUR y la República de Colombia."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con los criterios de origen del ACE 72.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_2_1_B_Mercosur_ACE_72_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del MERCOSUR (ACE 72)</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del ACE 72.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_2_3_1_B_Mercosur_ACE_72_Anexo_IV_Regimen_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del MERCOSUR (ACE 72)</a>."
      },
      {
        id: "reo",
        title: "REO",
        summary: "Enlace general a los requisitos de elegibilidad de origen de la DIAN.",
        details: "Cada país cuenta con un REO específico; visita las normativas de la DIAN para mayor claridad. <a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Paginas/DocumentosOrigen.aspx#collapse3\" target=\"_blank\" rel=\"noopener noreferrer\">Ver REO del MERCOSUR</a>."
      }
    ]
  },
  URY: {
    name: "Uruguay",
    summary: "Información del Acuerdo de Complementación Económica No. 72 entre MERCOSUR y Colombia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo MERCOSUR-Colombia.",
        details: "Acuerdo de Complementación Económica No. 72 entre los Estados Partes del MERCOSUR y la República de Colombia."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con los criterios de origen del ACE 72.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_2_1_B_Mercosur_ACE_72_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del MERCOSUR (ACE 72)</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del ACE 72.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_2_3_1_B_Mercosur_ACE_72_Anexo_IV_Regimen_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del MERCOSUR (ACE 72)</a>."
      },
      {
        id: "reo",
        title: "REO",
        summary: "Enlace general a los requisitos de elegibilidad de origen de la DIAN.",
        details: "Cada país cuenta con un REO específico; visita las normativas de la DIAN para mayor claridad. <a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Paginas/DocumentosOrigen.aspx#collapse3\" target=\"_blank\" rel=\"noopener noreferrer\">Ver REO del MERCOSUR</a>."
      }
    ]
  },
  CAN: {
    name: "Canadá",
    summary: "Información del Acuerdo de Libre Comercio entre Canadá y Colombia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial entre Canadá y Colombia.",
        details: "Acuerdo de Libre Comercio entre Canadá y la República de Colombia."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con los criterios de origen del tratado Canadá-Colombia.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_3_1_1_Canada_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen para Canadá</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al capítulo con reglas de origen del tratado Canadá-Colombia.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_3_3_1_Canada_Capitulo3_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen para Canadá</a>."
      },
      {
        id: "reo",
        title: "REO",
        summary: "Enlace al documento de requisitos de elegibilidad de origen para Canadá.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_3_4_1_Canada_REOs_Anexo_301.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver REO para Canadá</a>."
      }
    ]
  },
  DEU: {
    name: "Alemania",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Alemania.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  AUT: {
    name: "Austria",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Austria.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  BEL: {
    name: "Bélgica",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Bélgica.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  BGR: {
    name: "Bulgaria",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Bulgaria.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  AUS: {
    name: "Australia",
    summary: "Información del Sistema Generalizado de Preferencias (SGP) para Australia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del sistema de preferencias.",
        details: "Sistema Generalizado de Preferencias S.G.P."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento de criterios de origen para SGP.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_19_1_1_SGP_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del Sistema Generalizado de Preferencias (SGP)</a>."
      },
      {
        id: "normas",
        title: "Norma de origen",
        summary: "Norma de origen específica para Australia bajo SGP.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_19_3_4_SGP_UNCTAD_Australia_2018.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver norma de origen para Australia</a>."
      }
    ]
  },
  JPN: {
    name: "Japón",
    summary: "Información del Sistema Generalizado de Preferencias (SGP) para Japón.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del sistema de preferencias.",
        details: "Sistema Generalizado de Preferencias S.G.P."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento de criterios de origen para SGP.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_19_1_1_SGP_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del Sistema Generalizado de Preferencias (SGP)</a>."
      },
      {
        id: "normas",
        title: "Norma de origen",
        summary: "Norma de origen específica para Japón bajo SGP.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_19_3_5_SGP_UNCTAD_Japan_2017.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver norma de origen para Japón</a>."
      }
    ]
  },
  NZL: {
    name: "Nueva Zelanda",
    summary: "Información del Sistema Generalizado de Preferencias (SGP) para Nueva Zelanda.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del sistema de preferencias.",
        details: "Sistema Generalizado de Preferencias S.G.P."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento de criterios de origen para SGP.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_19_1_1_SGP_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del Sistema Generalizado de Preferencias (SGP)</a>."
      },
      {
        id: "normas",
        title: "Norma de origen",
        summary: "Norma de origen específica para Nueva Zelanda bajo SGP.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_19_3_6_SGP_UNCTAD_Nueva_Zelanda_1999.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver norma de origen para Nueva Zelanda</a>."
      }
    ]
  },
  TUR: {
    name: "Turquía",
    summary: "Información del Sistema Generalizado de Preferencias (SGP) para Turquía.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del sistema de preferencias.",
        details: "Sistema Generalizado de Preferencias S.G.P."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento de criterios de origen para SGP.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_19_1_1_SGP_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del Sistema Generalizado de Preferencias (SGP)</a>."
      },
      {
        id: "normas",
        title: "Norma de origen",
        summary: "Norma de origen específica para Turquía bajo SGP.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_19_3_7_SGP_UNCTAD_Turquia_2017.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver norma de origen para Turquía</a>."
      }
    ]
  },
  CYP: {
    name: "Chipre",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Chipre.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  HRV: {
    name: "Croacia",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Croacia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  DNK: {
    name: "Dinamarca",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Dinamarca.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  EST: {
    name: "Estonia",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Estonia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  SVK: {
    name: "Eslovaquia",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Eslovaquia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  SVN: {
    name: "Eslovenia",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Eslovenia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  ESP: {
    name: "España",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para España.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  FIN: {
    name: "Finlandia",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Finlandia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  FRA: {
    name: "Francia",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Francia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  GRC: {
    name: "Grecia",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Grecia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  HUN: {
    name: "Hungría",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Hungría.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  IRL: {
    name: "Irlanda",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Irlanda.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  ITA: {
    name: "Italia",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Italia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  LVA: {
    name: "Letonia",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Letonia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  LTU: {
    name: "Lituania",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Lituania.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  LUX: {
    name: "Luxemburgo",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Luxemburgo.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  MLT: {
    name: "Malta",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Malta.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  NLD: {
    name: "Países Bajos",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para los Países Bajos.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  POL: {
    name: "Polonia",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Polonia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  PRT: {
    name: "Portugal",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Portugal.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  GBR: {
    name: "Reino Unido",
    summary: "Información del acuerdo comercial entre el Reino Unido y Colombia, Ecuador y Perú.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial con el Reino Unido.",
        details: "Acuerdo Comercial entre el Reino Unido de Gran Bretaña e Irlanda del Norte por una parte y la República de Colombia, la República del Ecuador y la República del Perú por la otra."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Documento con la definición del concepto de productos originarios.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_21_3_1_Definicion_del_concepto_de_productos_originarios.pdf"
      }
    ]
  },
  CZE: {
    name: "República Checa",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para la República Checa.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  ROU: {
    name: "Rumanía",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Rumanía.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  SWE: {
    name: "Suecia",
    summary: "Información del acuerdo UE-Colombia, Perú y Ecuador para Suecia.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre la UE y Colombia, Perú y Ecuador.",
        details: "Acuerdo Comercial entre la Unión Europea y sus Estados Miembros por una parte, y Colombia, el Perú y Ecuador, por otra."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_1_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen del acuerdo UE</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen del acuerdo UE.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_1_3_1_UE_AC_Anexo_II_Reglas_de_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen del acuerdo UE</a>."
      }
    ]
  },
  VEN: {
    name: "Venezuela",
    summary: "Acuerdo comercial preferencial entre Colombia y Venezuela.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo entre Colombia y Venezuela.",
        details: "Acuerdo de Alcance Parcial de Naturaleza Comercial entre la República de Colombia y la República bolivariana de Venezuela AAP No 28."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con los criterios de origen aplicables.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_13_1_1_Venezuela_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen para Venezuela</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al anexo con las reglas de origen vigentes.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_13_3_1_Venezuela_Anexo_II_Regimen_Origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen para Venezuela</a>."
      },
      {
        id: "reo",
        title: "REO",
        summary: "Enlace al listado de Requisitos de Elegibilidad de Origen.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_13_4_1_Venezuela_REOs_Apendice_I_del_Anexo_II.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver REO para Venezuela</a>."
      }
    ]
  },
  BOL: {
    name: "Bolivia",
    summary: "Información relacionada con la Comunidad Andina para Bolivia.",
    otherAgreements: "Comunidad Andina: criterios y normas de origen aplicables. Para más información, consulte los criterios y normas oficiales y los REO sectoriales según el país.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Comunidad Andina (CAN)",
        details: "Comunidad Andina (CAN)."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace a la reseña de criterios de origen de la CAN.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_9_1_1_CAN_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen de la Comunidad Andina (CAN)</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace a las normas de origen de la CAN.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_9_3_1_CAN_Decision_416_97_Normas_de_origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen de la Comunidad Andina (Decisión 416/97)</a>."
      },
      {
        id: "reo",
        title: "REO",
        summary: "Notas sobre REO sectoriales.",
        details: "Cada país cuenta con un REO específico; por ejemplo, REO automotriz: <a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_9_4_2_CAN_R323_99_REOs_Automotor.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">REOs Automotor (CAN)</a> — REO textil: <a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_9_4_1_CAN_R506_97_REOs_PERU.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">REOs Textil (ej.)</a>. Para más, visite la página de normatividad de la DIAN."
      }
    ]
  },
  ECU: {
    name: "Ecuador",
    summary: "Información relacionada con la Comunidad Andina para Ecuador.",
    otherAgreements: "Comunidad Andina: criterios y normas de origen aplicables. Consulte enlaces oficiales y REO sectoriales según corresponda.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Comunidad Andina (CAN)",
        details: "Comunidad Andina (CAN)."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace a la reseña de criterios de origen de la CAN.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_9_1_1_CAN_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen de la Comunidad Andina (CAN)</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace a las normas de origen de la CAN.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_9_3_1_CAN_Decision_416_97_Normas_de_origen.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen de la Comunidad Andina (Decisión 416/97)</a>."
      },
      {
        id: "reo",
        title: "REO",
        summary: "Notas sobre REO sectoriales.",
        details: "Cada país cuenta con un REO específico; por ejemplo, REO automotriz: <a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_9_4_2_CAN_R323_99_REOs_Automotor.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">REOs Automotor (CAN)</a> — REO textil: <a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_9_4_1_CAN_R506_97_REOs_PERU.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">REOs Textil (ej.)</a>. Para más, visite la página de normatividad de la DIAN."
      }
    ]
  },
  CHL: {
    name: "Chile",
    summary: "Información del Acuerdo de la Alianza del Pacífico para Chile.",
    otherAgreements: "Además del acuerdo de la Alianza del Pacífico, existen otros instrumentos y referencias como el Acuerdo De Libre Comercio entre la República de Colombia y la República De Chile y el acuerdo de la Comunidad Andina.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial de la Alianza del Pacífico.",
        details: "Alianza del Pacífico."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen para la Alianza del Pacífico.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_8_1_1_AP_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen de la Alianza del Pacífico</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al capítulo con reglas de origen y procedimientos relacionados.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_8_3_1_AP_Cap%C3%ADtulo_4-Reglas_de_Origen_y_Proc_Relacionados.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen de la Alianza del Pacífico</a>."
      },
      {
        id: "reo",
        title: "REO",
        summary: "Enlace al documento de REO de la Alianza del Pacífico.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_8_4_1_AP_Reos.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver REO de la Alianza del Pacífico</a>."
      }
    ]
  },
  MEX: {
    name: "México",
    summary: "Información del Acuerdo de la Alianza del Pacífico para México.",
    otherAgreements: "Tratado de Libre Comercio entre los Estados Unidos Mexicanos y la República de Colombia (G-2) AAP No 33.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial de la Alianza del Pacífico.",
        details: "Alianza del Pacífico."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen para la Alianza del Pacífico.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_8_1_1_AP_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen de la Alianza del Pacífico</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al capítulo con reglas de origen y procedimientos relacionados.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_8_3_1_AP_Cap%C3%ADtulo_4-Reglas_de_Origen_y_Proc_Relacionados.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen de la Alianza del Pacífico</a>."
      },
      {
        id: "reo",
        title: "REO",
        summary: "Enlace al documento de REO de la Alianza del Pacífico.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_8_4_1_AP_Reos.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver REO de la Alianza del Pacífico</a>."
      }
    ]
  },
  PER: {
    name: "Perú",
    summary: "Información del Acuerdo de la Alianza del Pacífico para Perú.",
    otherAgreements: "Comunidad Andina: criterios y normas de origen aplicables.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial de la Alianza del Pacífico.",
        details: "Alianza del Pacífico."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Enlace al documento con criterios de origen para la Alianza del Pacífico.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_8_1_1_AP_Resena.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver criterios de origen de la Alianza del Pacífico</a>."
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Enlace al capítulo con reglas de origen y procedimientos relacionados.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_8_3_1_AP_Cap%C3%ADtulo_4-Reglas_de_Origen_y_Proc_Relacionados.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver normas de origen de la Alianza del Pacífico</a>."
      },
      {
        id: "reo",
        title: "REO",
        summary: "Enlace al documento de REO de la Alianza del Pacífico.",
        details: "<a href=\"https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_8_4_1_AP_Reos.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Ver REO de la Alianza del Pacífico</a>."
      }
    ]
  },
  KOR: {
    name: "República de Corea",
    summary: "Información del Acuerdo de Libre Comercio entre Colombia y la República de Corea.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial.",
        details: "Acuerdo de Libre Comercio entre la República de Colombia y la república de Corea."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Documento de criterios de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_6_1_Corea_Resena.pdf"
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Documento con reglas de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_6_3_1_Corea_Capitulo_3_Reglas_de_Origen.pdf"
      },
      {
        id: "reo",
        title: "REO",
        summary: "Requisitos de elegibilidad de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_6_4_2_Corea_REOs_Anexo_3_A_Parte_II.pdf"
      }
    ]
  },
  USA: {
    name: "Estados Unidos",
    summary: "Información del Acuerdo de Promoción Comercial entre Colombia y Estados Unidos.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial.",
        details: "Acuerdo de Promoción Comercial entre la República de Colombia y los Estados Unidos de América."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Documento de criterios de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_7_1_1_USA_Resena.pdf"
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Documento con reglas de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_7_3_2_USA_Cap%C3%ADtulo_4_Reglas_de_Origen_y_Procedimientos_de_Origen.pdf"
      },
      {
        id: "reo",
        title: "REO",
        summary: "Requisitos de elegibilidad de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_7_4_2_USA_REOs_A_4_1_Reglas_Origen_Especificas.pdf"
      }
    ]
  },
  CRI: {
    name: "Costa Rica",
    summary: "Información del Tratado de Libre Comercio entre Colombia y Costa Rica.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial.",
        details: "Tratado de Libre Comercio entre la República de Colombia y la República de Costa Rica."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Documento de criterios de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_10_1_1_Costa_Rica_Resena.pdf"
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Documento con reglas de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_10_3_1_Costa_Rica_Capitulo3_Reglas_Origen.pdf"
      },
      {
        id: "reo",
        title: "REO",
        summary: "Requisitos de elegibilidad de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_10_4_1_Costa_Rica_Anexo_3A_REOs.pdf"
      }
    ]
  },
  SLV: {
    name: "El Salvador",
    summary: "Información del Tratado de Libre Comercio entre Colombia y El Salvador, Guatemala y Honduras.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial.",
        details: "Tratado de Libre Comercio entre la República de Colombia y las Repúblicas de El Salvador, Guatemala y Honduras."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Documento de criterios de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_11_1_1_TNCA_Resena.pdf"
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Documento con reglas de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_11_3_1_TNCA_Capitulo_4_Reglas_de_Origen.pdf"
      },
      {
        id: "reo",
        title: "REO",
        summary: "Requisitos de elegibilidad de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_11_3_6_Anexo_4_3_Reglas_de_Origen_Especificas.pdf"
      }
    ]
  },
  GTM: {
    name: "Guatemala",
    summary: "Información del Tratado de Libre Comercio entre Colombia y El Salvador, Guatemala y Honduras.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial.",
        details: "Tratado de Libre Comercio entre la República de Colombia y las Repúblicas de El Salvador, Guatemala y Honduras."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Documento de criterios de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_11_1_1_TNCA_Resena.pdf"
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Documento con reglas de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_11_3_1_TNCA_Capitulo_4_Reglas_de_Origen.pdf"
      },
      {
        id: "reo",
        title: "REO",
        summary: "Requisitos de elegibilidad de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_11_3_6_Anexo_4_3_Reglas_de_Origen_Especificas.pdf"
      }
    ]
  },
  HND: {
    name: "Honduras",
    summary: "Información del Tratado de Libre Comercio entre Colombia y El Salvador, Guatemala y Honduras.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial.",
        details: "Tratado de Libre Comercio entre la República de Colombia y las Repúblicas de El Salvador, Guatemala y Honduras."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Documento de criterios de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_11_1_1_TNCA_Resena.pdf"
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Documento con reglas de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_11_3_1_TNCA_Capitulo_4_Reglas_de_Origen.pdf"
      },
      {
        id: "reo",
        title: "REO",
        summary: "Requisitos de elegibilidad de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_11_3_6_Anexo_4_3_Reglas_de_Origen_Especificas.pdf"
      }
    ]
  },
  PAN: {
    name: "Panamá",
    summary: "Información del Acuerdo de Alcance Parcial No 29 entre Colombia y Panamá.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial.",
        details: "Acuerdo de Alcance Parcial No 29 entre la República de Colombia y la República de Panamá."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Documento de criterios de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_14_1_1_Panama_Resena.pdf"
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Documento con reglamento sobre el origen de mercancías.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_14_3_1_Panama_AnexoI_Reglamento_sobreel_Origen_dela_Mercancias.pdf"
      }
    ]
  },
  BRB: {
    name: "Barbados",
    summary: "Información del Acuerdo de Alcance Parcial No 31 sobre Comercio entre Colombia y CARICOM.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial.",
        details: "Acuerdo de Alcance Parcial No 31 sobre Comercio Y Cooperación Económica y Técnica entre La República De Colombia Y La CARICOM."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Documento de criterios de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_15_1_1_Caricom_Resena.pdf"
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Documento con normas de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_15_3_2_Caricom_Anexo_III_Normas_Origen.pdf"
      }
    ]
  },
  GUY: {
    name: "Guyana",
    summary: "Información del Acuerdo de Alcance Parcial No 31 sobre Comercio entre Colombia y CARICOM.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial.",
        details: "Acuerdo de Alcance Parcial No 31 sobre Comercio Y Cooperación Económica y Técnica entre La República De Colombia Y La CARICOM."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Documento de criterios de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_15_1_1_Caricom_Resena.pdf"
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Documento con normas de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_15_3_2_Caricom_Anexo_III_Normas_Origen.pdf"
      }
    ]
  },
  JAM: {
    name: "Jamaica",
    summary: "Información del Acuerdo de Alcance Parcial No 31 sobre Comercio entre Colombia y CARICOM.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial.",
        details: "Acuerdo de Alcance Parcial No 31 sobre Comercio Y Cooperación Económica y Técnica entre La República De Colombia Y La CARICOM."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Documento de criterios de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_15_1_1_Caricom_Resena.pdf"
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Documento con normas de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_15_3_2_Caricom_Anexo_III_Normas_Origen.pdf"
      }
    ]
  },
  TTO: {
    name: "Trinidad y Tobago",
    summary: "Información del Acuerdo de Alcance Parcial No 31 sobre Comercio entre Colombia y CARICOM.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial.",
        details: "Acuerdo de Alcance Parcial No 31 sobre Comercio Y Cooperación Económica y Técnica entre La República De Colombia Y La CARICOM."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Documento de criterios de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_15_1_1_Caricom_Resena.pdf"
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Documento con normas de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_15_3_2_Caricom_Anexo_III_Normas_Origen.pdf"
      }
    ]
  },
  CUB: {
    name: "Cuba",
    summary: "Información del Acuerdo de Complementación Económica No 49 entre Colombia y Cuba.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial.",
        details: "Acuerdo de Complementación Económica No 49 entre la Republica de Colombia y la República de Cuba."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Documento de criterios de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_16_1_1_Cuba_Resena.pdf"
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Documento con régimen de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_16_3_2_Cuba_Anexo_III_Segundo_Protocolo_Adicional_Regimen_Origen.pdf"
      },
      {
        id: "reo",
        title: "REO",
        summary: "Requisitos de elegibilidad de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_16_4_1_Cuba_Anexo_REO.pdf"
      }
    ]
  },
  ISR: {
    name: "Israel",
    summary: "Información del Tratado de Libre Comercio entre Colombia e Israel.",
    options: [
      {
        id: "acuerdo",
        title: "Nombre del acuerdo",
        summary: "Nombre oficial del acuerdo comercial.",
        details: "Tratado de Libre Comercio entre la República de Colombia y el Estado De Israel."
      },
      {
        id: "criterios",
        title: "Criterios de origen",
        summary: "Documento de criterios de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_20_1_Israel_Resena.pdf"
      },
      {
        id: "normas",
        title: "Normas de origen",
        summary: "Documento con reglas de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_20_3_1_TLC_Colombia_Israel_Capitulo_3_Reglas_de_Origen.pdf"
      },
      {
        id: "reo",
        title: "REO",
        summary: "Requisitos de elegibilidad de origen.",
        url: "https://www.dian.gov.co/aduanas/aspectecmercancias/Origen1/2_4_20_4_1_TLC_Colombia_Israel_Reglas_Especificas_de_Origen_Anexo_3_A.pdf"
      }
    ]
  }
};

/*
  This default entry is used when a country does not yet have a specific record.
  You can add more country ISO A3 codes above to customize individual country pages.
*/
window.defaultCountryInfo = {
  name: "En el momento no hay acuerdo con Colombia",
};
