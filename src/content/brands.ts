/** Owner-approved original brand assets and link destinations. See docs/brand-assets. */
export type BrandLocale = "en" | "ar" | "de";
export interface BrandAsset {
  name: Record<BrandLocale, string>;
  href: string;
  src: string;
  crop?: {viewBox: string; width: number; height: number; transform?: string};
  darkSurface?: boolean;
}

export const brandAssets = {
  "asaas": {
    "name": {
      "en": "ASAAS AI",
      "ar": "أساس الذكاء الاصطناعي",
      "de": "ASAAS AI"
    },
    "href": "https://ai-asaas.com/",
    "src": "/brands/asaas.webp"
  },
  "ahd": {
    "name": {
      "en": "AHD Financial Services",
      "ar": "عهد للخدمات المالية",
      "de": "AHD Financial Services"
    },
    "href": "https://www.ahdfinancial.com/",
    "src": "/brands/transparent/ahd.png"
  },
  "jaib": {
    "name": {
      "en": "JAIB Wallet",
      "ar": "محفظة جيب",
      "de": "JAIB Wallet"
    },
    "href": "https://e-jaib.com/ar/aboutUs",
    "src": "/brands/transparent/jaib.png"
  },
  "water": {
    "name": {
      "en": "Hodeidah Water & Sanitation",
      "ar": "مياه وصرف صحي الحديدة",
      "de": "Hodeidah Water & Sanitation"
    },
    "href": "https://www.hwslcye.com/",
    "src": "/brands/transparent/water.png"
  },
  "rahma": {
    "name": {
      "en": "Al-Rahma Foundation",
      "ar": "مؤسسة الرحمة للتنمية",
      "de": "Al-Rahma Foundation"
    },
    "href": "https://www.rahma-ye.org/en",
    "src": "/brands/rahma.png",
    "crop": {
      "viewBox": "1260 45 610 750",
      "width": 1907,
      "height": 849
    }
  },
  "schools": {
    "name": {
      "en": "Glory of Civilization Schools",
      "ar": "مدارس مجد الحضارة",
      "de": "Glory of Civilization Schools"
    },
    "href": "https://www.facebook.com/majdalhadaraschools",
    "src": "/brands/transparent/schools.png"
  },
  "twintech": {
    "name": {
      "en": "IUTT — Twintech Yemen",
      "ar": "جامعة تونتك الدولية للتكنولوجيا",
      "de": "IUTT — Twintech Yemen"
    },
    "href": "https://iutt.edu.ye/ar/",
    "src": "/brands/twintech.png"
  },
  "sanaa": {
    "name": {
      "en": "Sana’a University — Engineering",
      "ar": "جامعة صنعاء — كلية الهندسة",
      "de": "Sana’a University — Engineering"
    },
    "href": "https://su.edu.ye/ce/en/home-en/",
    "src": "/brands/transparent/sanaa.png"
  },
  "newhorizons": {
    "name": {
      "en": "New Horizons Yemen",
      "ar": "مراكز نيوهورايزن — اليمن",
      "de": "New Horizons Yemen"
    },
    "href": "https://nhyemen.com/",
    "src": "/brands/newhorizons.svg",
    "crop": {
      "viewBox": "0 0 145 189",
      "width": 842,
      "height": 189
    }
  },
  "stc": {
    "name": {
      "en": "Science & Technology Center",
      "ar": "مركز العلوم والتقنية",
      "de": "Science & Technology Center"
    },
    "href": "https://www.facebook.com/sanaa.stc",
    "src": "/brands/transparent/stc.png"
  },
  "cyber": {
    "name": {
      "en": "CyberAI Club",
      "ar": "نادي CYBERAI",
      "de": "CyberAI Club"
    },
    "href": "https://iutt.edu.ye/ar/%D8%AF%D9%88%D8%B1%D8%A9-%D8%A7%D9%84%D8%A3%D8%AA%D9%85%D8%AA%D8%A9-%D9%88%D9%88%D9%83%D9%84%D8%A7%D8%A1-%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A/",
    "src": "/brands/transparent/cyber.png"
  },
  "aiapproach": {
    "name": {
      "en": "AI Approach Club",
      "ar": "نادي نهج الذكاء الاصطناعي",
      "de": "AI Approach Club"
    },
    "href": "https://aiapproachclub.com/",
    "src": "/brands/transparent/aiapproach.png"
  },
  "elite": {
    "name": {
      "en": "Yemeni Elite Association",
      "ar": "تكتل نخبة اليمن",
      "de": "Yemeni Elite Association"
    },
    "href": "https://www.facebook.com/profile.php?id=61572728274907",
    "src": "/brands/transparent/elite.png"
  },
  "intern": {
    "name": {
      "en": "Yemen Intern",
      "ar": "منصة يمن إنترن — المتدرب اليمني",
      "de": "Yemen Intern"
    },
    "href": "https://yemenintern.com/",
    "src": "/brands/transparent/intern.png"
  },
  "alhamdi": {
    "name": {
      "en": "Al-Hamdi Foundation",
      "ar": "مؤسسة الحمدي للتنمية الإنسانية",
      "de": "Al-Hamdi Foundation"
    },
    "href": "https://alhamdifoundation.org/",
    "src": "/brands/alhamdi.png",
    "crop": {
      "viewBox": "470 15 160 155",
      "width": 640,
      "height": 183
    },
    "darkSurface": true
  },
  "nastatee": {
    "name": {
      "en": "Nastatee Charity Association",
      "ar": "جمعية نستطيع الخيرية",
      "de": "Nastatee Charity Association"
    },
    "href": "https://www.facebook.com/WeC7n",
    "src": "/brands/transparent/nastatee.png"
  },
  "spe": {
    "name": {
      "en": "Society of Petroleum Engineers",
      "ar": "جمعية مهندسي البترول",
      "de": "Society of Petroleum Engineers"
    },
    "href": "https://www.spe.org/",
    "src": "/brands/spe.svg"
  },
  "mikrotik": {
    "name": {
      "en": "MikroTik",
      "ar": "MikroTik",
      "de": "MikroTik"
    },
    "href": "https://mikrotik.com/",
    "src": "/brands/mikrotik.svg"
  },
  "oracle": {
    "name": {
      "en": "Oracle",
      "ar": "Oracle",
      "de": "Oracle"
    },
    "href": "https://www.oracle.com/",
    "src": "/brands/oracle.svg"
  },
  "comptia": {
    "name": {
      "en": "CompTIA",
      "ar": "CompTIA",
      "de": "CompTIA"
    },
    "href": "https://www.comptia.org/",
    "src": "/brands/comptia.svg"
  },
  "github": {
    "name": {
      "en": "GitHub",
      "ar": "GitHub",
      "de": "GitHub"
    },
    "href": "https://brand.github.com/foundations/logo",
    "src": "/brands/transparent/github.png"
  },
  "linkedin": {
    "name": {
      "en": "LinkedIn",
      "ar": "LinkedIn",
      "de": "LinkedIn"
    },
    "href": "https://brand.linkedin.com/",
    "src": "/brands/linkedin.svg"
  },
  "instagram": {
    "name": {
      "en": "Instagram",
      "ar": "Instagram",
      "de": "Instagram"
    },
    "href": "https://about.meta.com/brand/resources/instagram/",
    "src": "/brands/instagram.svg"
  },
  "dotnet": {
    "name": {
      "en": ".NET",
      "ar": ".NET",
      "de": ".NET"
    },
    "href": "https://dotnet.microsoft.com/",
    "src": "/brands/dotnet.svg"
  },
  "flutter": {
    "name": {
      "en": "Flutter",
      "ar": "Flutter",
      "de": "Flutter"
    },
    "href": "https://flutter.dev/brand",
    "src": "/brands/flutter.svg"
  },
  "python": {
    "name": {
      "en": "Python",
      "ar": "Python",
      "de": "Python"
    },
    "href": "https://www.python.org/community/logos/",
    "src": "/brands/python.svg"
  },
  "pytorch": {
    "name": {
      "en": "PyTorch",
      "ar": "PyTorch",
      "de": "PyTorch"
    },
    "href": "https://pytorch.org/",
    "src": "/brands/pytorch.svg"
  },
  "opencv": {
    "name": {
      "en": "OpenCV",
      "ar": "OpenCV",
      "de": "OpenCV"
    },
    "href": "https://opencv.org/",
    "src": "/brands/opencv.svg"
  },
  "tensorflow": {
    "name": {
      "en": "TensorFlow",
      "ar": "TensorFlow",
      "de": "TensorFlow"
    },
    "href": "https://www.tensorflow.org/",
    "src": "/brands/tensorflow.svg"
  },
  "arduino": {
    "name": {
      "en": "Arduino",
      "ar": "Arduino",
      "de": "Arduino"
    },
    "href": "https://www.arduino.cc/",
    "src": "/brands/arduino.svg"
  },
  "raspberrypi": {
    "name": {
      "en": "Raspberry Pi",
      "ar": "Raspberry Pi",
      "de": "Raspberry Pi"
    },
    "href": "https://www.raspberrypi.com/",
    "src": "/brands/raspberrypi.svg"
  },
  "matlab": {
    "name": {
      "en": "MATLAB",
      "ar": "MATLAB",
      "de": "MATLAB"
    },
    "href": "https://www.mathworks.com/products/matlab.html",
    "src": "/brands/matlab.svg"
  }
} satisfies Record<string, BrandAsset>;

export type BrandId = keyof typeof brandAssets;
