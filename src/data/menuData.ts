/**
 * ESTRUTURA DE DADOS DO CARDÁPIO - Multi-Regional
 * 
 * Cada produto agora possui um array de locations onde está disponível
 * Locations: 'aguas-claras' | 'sudoeste' | 'asa-norte' | 'asa-sul' | 'asa-sul-402'
 * 
 * Estrutura que replica o retorno de um Controller REST:
 * GET /api/v1/menu/restaurant/{location}
 */

export type Location = 'aguas-claras' | 'sudoeste' | 'asa-norte' | 'asa-sul' | 'asa-sul-402';

export interface LocationInfo {
  id: Location;
  name: string;
  shortName: string;
  address: string;
}

export const locations: LocationInfo[] = [
  {
    id: 'aguas-claras',
    name: 'Águas Claras',
    shortName: 'Águas Claras',
    address: 'SCLN 404, Bloco A, Loja 12'
  },
  {
    id: 'sudoeste',
    name: 'Sudoeste',
    shortName: 'Sudoeste',
    address: 'CLSW 302, Bloco B, Loja 25'
  },
  {
    id: 'asa-norte',
    name: 'Asa Norte',
    shortName: 'Asa Norte',
    address: 'CLN 210, Bloco C, Loja 18'
  },
  {
    id: 'asa-sul',
    name: 'Asa Sul',
    shortName: 'Asa Sul',
    address: 'CLS 109, Bloco A, Loja 8'
  },
  {
    id: 'asa-sul-402',
    name: 'Asa Sul 402',
    shortName: 'Asa Sul 402',
    address: 'CLS 402, Bloco D, Loja 30'
  }
];

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  available: boolean;
  locations: Location[]; // Array de locais onde o prato está disponível
}

export interface Category {
  id: number;
  name: string;
  subtitle?: string;
  displayOrder: number;
  products: Product[];
}

export const menuData: Category[] = [
  {
    id: 1,
    name: 'Pratos Family',
    subtitle: '(Exclusivo Almoço)',
    displayOrder: 1,
    products: [
      {
        id: 101,
        name: 'Yakissoba Family',
        description: 'Macarrão grosso salteado no molho shoyu com legumes frescos (cenoura, repolho, brócolis) e proteína à escolha. Acompanha batata palha crocante. Serve 2-3 pessoas confortavelmente.',
        price: 68.90,
        imageUrl: 'https://images.unsplash.com/photo-1664079555522-e3c96c0242f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'sudoeste', 'asa-norte'] // Não disponível em Asa Sul
      },
      {
        id: 102,
        name: 'Tonkotsu Family',
        description: 'Nosso tradicional caldo cremoso de ossos de porco em versão generosa. Acompanha 6 fatias de chashu, 3 ovos marinados, macarrão artesanal, nori e cebolinha. Serve 2-3 pessoas.',
        price: 89.90,
        imageUrl: 'https://images.unsplash.com/photo-1635379511574-bc167ca085c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'asa-sul', 'asa-sul-402'] // Exclusivo de algumas unidades
      },
      {
        id: 103,
        name: 'Udon Family Bowl',
        description: 'Macarrão grosso de trigo em caldo dashi com tempura de camarão, legumes e ovo. Porção generosa para 2-3 pessoas.',
        price: 74.90,
        imageUrl: 'https://images.unsplash.com/photo-1610554666975-339e1f736bc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['sudoeste', 'asa-norte', 'asa-sul-402'] // Exclusivo dessas unidades
      }
    ]
  },
  {
    id: 2,
    name: 'Entradas',
    subtitle: undefined,
    displayOrder: 2,
    products: [
      {
        id: 201,
        name: 'Gyoza (6 unidades)',
        description: 'Pastéis japoneses recheados com porco e vegetais, grelhados até ficarem crocantes. Servidos com molho ponzu.',
        price: 24.90,
        imageUrl: 'https://images.unsplash.com/photo-1703080173985-936514c7c8bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'sudoeste', 'asa-norte', 'asa-sul', 'asa-sul-402'] // Todas
      },
      {
        id: 202,
        name: 'Tempura Mista',
        description: 'Seleção de legumes e camarões empanados em massa leve e crocante. Acompanha molho tentsuyu.',
        price: 32.90,
        imageUrl: 'https://images.unsplash.com/photo-1758945185414-d9e08cb60baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'sudoeste', 'asa-norte', 'asa-sul', 'asa-sul-402'] // Todas
      },
      {
        id: 203,
        name: 'Karaage',
        description: 'Frango marinado em shoyu e gengibre, frito até ficar dourado e crocante. Servido com maionese japonesa.',
        price: 28.90,
        imageUrl: 'https://images.unsplash.com/photo-1705359573945-bcf2d0b70b0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'sudoeste', 'asa-norte', 'asa-sul', 'asa-sul-402'] // Todas
      },
      {
        id: 204,
        name: 'Edamame Especial',
        description: 'Vagens de soja no vapor com alho tostado e pimenta. Opção leve e saborosa.',
        price: 18.90,
        imageUrl: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['asa-norte', 'asa-sul', 'asa-sul-402'] // Exclusivo Asa Norte e Sul
      },
      {
        id: 205,
        name: 'Harumaki (4 unidades)',
        description: 'Rolinhos primavera fritos recheados com legumes e carne de porco. Crocantes e deliciosos.',
        price: 22.90,
        imageUrl: 'https://images.unsplash.com/photo-1703080173985-936514c7c8bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'sudoeste'] // Exclusivo Águas Claras e Sudoeste
      }
    ]
  },
  {
    id: 3,
    name: 'Lamens',
    subtitle: undefined,
    displayOrder: 3,
    products: [
      {
        id: 301,
        name: 'Tonkotsu Ramen',
        description: 'Caldo cremoso de ossos de porco com macarrão artesanal, chashu, ovo marinado e cebolinha.',
        price: 48.90,
        imageUrl: 'https://images.unsplash.com/photo-1635379511574-bc167ca085c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'sudoeste', 'asa-norte', 'asa-sul', 'asa-sul-402'] // Todas
      },
      {
        id: 302,
        name: 'Shoyu Ramen',
        description: 'Tradicional caldo à base de shoyu com macarrão, porco desfiado, nori e bambu.',
        price: 45.90,
        imageUrl: 'https://images.unsplash.com/photo-1707322467700-945f9bef9c58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'sudoeste', 'asa-norte', 'asa-sul', 'asa-sul-402'] // Todas
      },
      {
        id: 303,
        name: 'Spicy Miso Ramen',
        description: 'Caldo picante de missô com macarrão, carne moída, broto de feijão e pimenta vermelha.',
        price: 49.90,
        imageUrl: 'https://images.unsplash.com/photo-1637024696628-02cb19cc1829?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'sudoeste', 'asa-norte', 'asa-sul', 'asa-sul-402'] // Todas
      },
      {
        id: 304,
        name: 'Tantanmen',
        description: 'Ramen picante com caldo de gergelim, carne moída temperada e bok choy. Sabor intenso e autêntico.',
        price: 52.90,
        imageUrl: 'https://images.unsplash.com/photo-1637024696628-02cb19cc1829?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['asa-sul', 'asa-sul-402'] // Exclusivo Asa Sul
      }
    ]
  },
  {
    id: 4,
    name: 'Yakissobas',
    subtitle: undefined,
    displayOrder: 4,
    products: [
      {
        id: 401,
        name: 'Yakissoba Tradicional',
        description: 'Macarrão grosso salteado no molho shoyu com legumes frescos e proteína à escolha (frango, porco ou misto).',
        price: 38.90,
        imageUrl: 'https://images.unsplash.com/photo-1664079555522-e3c96c0242f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'sudoeste', 'asa-norte', 'asa-sul', 'asa-sul-402'] // Todas
      },
      {
        id: 402,
        name: 'Yakissoba de Camarão',
        description: 'Macarrão salteado com camarões grandes, legumes e molho especial de ostra.',
        price: 52.90,
        imageUrl: 'https://images.unsplash.com/photo-1664079555522-e3c96c0242f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'asa-norte', 'asa-sul-402'] // Não disponível em todas
      }
    ]
  },
  {
    id: 5,
    name: 'Udons',
    subtitle: undefined,
    displayOrder: 5,
    products: [
      {
        id: 501,
        name: 'Kake Udon',
        description: 'Macarrão grosso de trigo em caldo dashi suave. Servido com cebolinha, nori e kamaboko.',
        price: 42.90,
        imageUrl: 'https://images.unsplash.com/photo-1610554666975-339e1f736bc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'sudoeste', 'asa-norte', 'asa-sul', 'asa-sul-402'] // Todas
      },
      {
        id: 502,
        name: 'Tempura Udon',
        description: 'Udon em caldo quente acompanhado de tempura de camarão e vegetais crocantes.',
        price: 54.90,
        imageUrl: 'https://images.unsplash.com/photo-1610554666975-339e1f736bc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'sudoeste', 'asa-norte'] // Não disponível em Asa Sul
      },
      {
        id: 503,
        name: 'Curry Udon',
        description: 'Macarrão udon em caldo de curry japonês com legumes e proteína. Reconfortante e aromático.',
        price: 46.90,
        imageUrl: 'https://images.unsplash.com/photo-1610554666975-339e1f736bc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['asa-sul', 'asa-sul-402'] // Exclusivo Asa Sul
      }
    ]
  },
  {
    id: 6,
    name: 'Karê',
    subtitle: '(Curry Japonês)',
    displayOrder: 6,
    products: [
      {
        id: 601,
        name: 'Chicken Katsu Curry',
        description: 'Frango empanado crocante sobre arroz japonês, coberto com molho curry caseiro. Acompanha legumes.',
        price: 44.90,
        imageUrl: 'https://images.unsplash.com/photo-1706145779556-f2c642db2699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'sudoeste', 'asa-norte', 'asa-sul', 'asa-sul-402'] // Todas
      },
      {
        id: 602,
        name: 'Vegetable Curry',
        description: 'Curry vegetariano com batata, cenoura, abóbora e berinjela sobre arroz. Rico e aromático.',
        price: 38.90,
        imageUrl: 'https://images.unsplash.com/photo-1706145779556-f2c642db2699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['aguas-claras', 'sudoeste', 'asa-norte', 'asa-sul', 'asa-sul-402'] // Todas
      },
      {
        id: 603,
        name: 'Beef Curry Premium',
        description: 'Curry japonês com cubos de carne bovina macia, batatas e cenouras. Servido com arroz e fukujinzuke.',
        price: 54.90,
        imageUrl: 'https://images.unsplash.com/photo-1706145779556-f2c642db2699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
        available: true,
        locations: ['sudoeste', 'asa-sul-402'] // Exclusivo apenas 2 unidades
      }
    ]
  }
];

/**
 * FUNÇÃO HELPER: Filtra o cardápio por localização
 */
export function getMenuByLocation(location: Location): Category[] {
  return menuData
    .map(category => ({
      ...category,
      products: category.products.filter(product => 
        product.locations.includes(location)
      )
    }))
    .filter(category => category.products.length > 0);
}
