// Demonstração não oficial. Preços indicativos, a confirmar com o estabelecimento.
export const BUSINESS = {
  "slug": "violas9-viseu",
  "storageKey": "violas9-viseu_cart_v1",
  "name": "Violas 9",
  "shortName": "Violas 9",
  "neighborhood": "Viseu, Portugal",
  "tagline": "Petiscos, hambúrgueres e sobremesas, para comer no local, levar ou receber.",
  "heroImage": "/images/hero-loja.webp",
  "heroAlt": "Violas 9",
  "address": "R. Adelino Azevedo Pinto 39, Viseu",
  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Violas%209%20Viseu",
  "hoursText": "Horário a confirmar",
  "openLabel": "Demonstração",
  "closedLabel": "Demonstração",
  "ratingLabel": "Ver no Google Maps",
  "whatsapp": "5511977044976",
  "orderTypes": [
    {
      "id": "retirada",
      "label": "Para levar"
    },
    {
      "id": "mesa",
      "label": "Na mesa"
    },
    {
      "id": "delivery",
      "label": "Entrega"
    }
  ],
  "payments": [
    "MB Way",
    "Multibanco",
    "Dinheiro"
  ],
  "paymentSummary": "MB Way, Multibanco e dinheiro (a confirmar)",
  "highlights": [
    "Ovos rotos e pastel de massa tenra",
    "Mousse de maracujá",
    "Pedido organizado direto no WhatsApp"
  ],
  "upgradeOffer": null,
  "primaryCta": {
    "categoryId": "petiscos",
    "label": "Petiscos"
  },
  "secondaryCta": {
    "categoryId": "burgers",
    "label": "Hambúrgueres"
  },
  "searchPlaceholder": "Pesquisar na ementa...",
  "footerSubtext": "Proposta de ementa digital, ainda não ativada.",
  "tutorialSteps": [
    {
      "id": "0",
      "iconName": "smartphone",
      "badge": "1 · Um link só",
      "title": "A ementa abre no telemóvel",
      "desc": "Sem descarregar aplicações: o cliente abre o link ou o código QR e vê fotos e preços.",
      "tip": "Funciona no Google Maps, Instagram e WhatsApp."
    },
    {
      "id": "1",
      "iconName": "trending",
      "badge": "2 · Sugestões no pedido",
      "title": "Bebida sugerida antes de enviar",
      "desc": "Ao rever o pedido, o cliente pode juntar uma bebida com um toque.",
      "tip": "Menos perguntas por mensagem."
    },
    {
      "id": "2",
      "iconName": "message",
      "badge": "3 · Pedido no WhatsApp",
      "title": "Chega tudo organizado",
      "desc": "Artigos, quantidades, modalidade e forma de pagamento numa só mensagem."
    },
    {
      "id": "3",
      "iconName": "zap",
      "badge": "4 · Sem comissões",
      "title": "Os pedidos são vossos",
      "desc": "O Violas 9 recebe os pedidos diretamente, sem comissão por pedido.",
      "tip": "Experimente montar um pedido."
    }
  ]
}

export const CATEGORIES = [
  {
    "id": "petiscos",
    "name": "Petiscos",
    "subtitle": "Para partilhar"
  },
  {
    "id": "burgers",
    "name": "Hambúrgueres",
    "subtitle": "Feitos na hora"
  },
  {
    "id": "final",
    "name": "Sobremesas e Bebidas",
    "subtitle": "Para fechar"
  }
]

export const FEATURED_IDS = [
  "rotos",
  "massa-tenra",
  "classic",
  "maracuja"
]
export const CROSS_SELL_DRINK_IDS = [
  "cola",
  "agua"
]

export const ITEMS = [
  {
    "id": "rotos",
    "category": "petiscos",
    "name": "Ovos Rotos",
    "price": 9.5,
    "image": "/images/rotos.webp",
    "desc": "Ovos, batata e presunto.",
    "options": [],
    "tag": "Muito elogiado"
  },
  {
    "id": "massa-tenra",
    "category": "petiscos",
    "name": "Pastel de Massa Tenra",
    "price": 3.5,
    "image": "/images/massa-tenra.webp",
    "desc": "Massa estaladiça recheada.",
    "options": []
  },
  {
    "id": "chourico",
    "category": "petiscos",
    "name": "Chouriço Assado",
    "price": 6.5,
    "image": "/images/chourico.webp",
    "desc": "Assado à mesa.",
    "options": []
  },
  {
    "id": "fritas",
    "category": "petiscos",
    "name": "Batatas fritas",
    "price": 3.0,
    "image": "/images/fritas.webp",
    "desc": "Estaladiças.",
    "options": []
  },
  {
    "id": "classic",
    "category": "burgers",
    "name": "Hambúrguer Clássico",
    "price": 9.0,
    "image": "/images/classic.webp",
    "desc": "Carne, queijo e salada.",
    "options": []
  },
  {
    "id": "xbacon",
    "category": "burgers",
    "name": "Hambúrguer com Bacon",
    "price": 10.0,
    "image": "/images/xbacon.webp",
    "desc": "Carne, queijo e bacon.",
    "options": []
  },
  {
    "id": "maracuja",
    "category": "final",
    "name": "Mousse de Maracujá",
    "price": 3.0,
    "image": "/images/maracuja.webp",
    "desc": "Sobremesa da casa.",
    "options": []
  },
  {
    "id": "mousse",
    "category": "final",
    "name": "Mousse de Chocolate",
    "price": 3.0,
    "image": "/images/mousse.webp",
    "desc": "Cremosa.",
    "options": []
  },
  {
    "id": "cola",
    "category": "final",
    "name": "Refrigerante de cola",
    "price": 2.0,
    "image": "/images/cola.webp",
    "desc": "Servido fresco.",
    "options": []
  },
  {
    "id": "agua",
    "category": "final",
    "name": "Água",
    "price": 1.2,
    "image": "/images/agua.webp",
    "desc": "Fresca ou natural.",
    "options": []
  }
]

const eur = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' })
export function formatEUR(v) {
  return eur.format(v)
}

export function isOpenNow() {
  return true
}
