import { Product, StoreBranch } from './types';

export const products: Product[] = [
  {
    "id": "p1",
    "slug": "mono-box-tee",
    "title": "Mono Box Tee",
    "category": "Tops",
    "collection": "Shadow Signal",
    "shortDescription": "Mono Box Tee mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Mono Box Tee là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "new",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Mono Box Tee</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Mono Box Tee</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Mono Box Tee</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": true,
    "isBestSeller": true,
    "variants": [
      {
        "id": "v1-1",
        "size": "S",
        "color": "Black",
        "price": 390000,
        "compareAtPrice": 480000,
        "stock": 0
      },
      {
        "id": "v1-2",
        "size": "M",
        "color": "White",
        "price": 400000,
        "compareAtPrice": 480000,
        "stock": 6
      },
      {
        "id": "v1-3",
        "size": "L",
        "color": "Stone",
        "price": 410000,
        "compareAtPrice": 480000,
        "stock": 7
      },
      {
        "id": "v1-4",
        "size": "XL",
        "color": "Olive",
        "price": 420000,
        "compareAtPrice": 480000,
        "stock": 8
      }
    ]
  },
  {
    "id": "p2",
    "slug": "signal-hoodie",
    "title": "Signal Hoodie",
    "category": "Bottoms",
    "collection": "Quiet Motion",
    "shortDescription": "Signal Hoodie mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Signal Hoodie là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "core",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Signal Hoodie</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Signal Hoodie</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Signal Hoodie</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": false,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v2-1",
        "size": "S",
        "color": "White",
        "price": 415000,
        "compareAtPrice": null,
        "stock": 6
      },
      {
        "id": "v2-2",
        "size": "M",
        "color": "Stone",
        "price": 425000,
        "compareAtPrice": null,
        "stock": 7
      },
      {
        "id": "v2-3",
        "size": "L",
        "color": "Olive",
        "price": 435000,
        "compareAtPrice": null,
        "stock": 8
      },
      {
        "id": "v2-4",
        "size": "XL",
        "color": "Black",
        "price": 445000,
        "compareAtPrice": null,
        "stock": 9
      }
    ]
  },
  {
    "id": "p3",
    "slug": "fade-cargo-pants",
    "title": "Fade Cargo Pants",
    "category": "Outerwear",
    "collection": "Studio Uniform",
    "shortDescription": "Fade Cargo Pants mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Fade Cargo Pants là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "new",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Fade Cargo Pants</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Fade Cargo Pants</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Fade Cargo Pants</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": true,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v3-1",
        "size": "S",
        "color": "Stone",
        "price": 440000,
        "compareAtPrice": null,
        "stock": 7
      },
      {
        "id": "v3-2",
        "size": "M",
        "color": "Olive",
        "price": 450000,
        "compareAtPrice": null,
        "stock": 8
      },
      {
        "id": "v3-3",
        "size": "L",
        "color": "Black",
        "price": 460000,
        "compareAtPrice": null,
        "stock": 9
      },
      {
        "id": "v3-4",
        "size": "XL",
        "color": "White",
        "price": 470000,
        "compareAtPrice": null,
        "stock": 10
      }
    ]
  },
  {
    "id": "p4",
    "slug": "studio-polo",
    "title": "Studio Polo",
    "category": "Polo",
    "collection": "Shadow Signal",
    "shortDescription": "Studio Polo mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Studio Polo là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "core",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Studio Polo</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Studio Polo</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Studio Polo</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": false,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v4-1",
        "size": "S",
        "color": "Olive",
        "price": 465000,
        "compareAtPrice": 555000,
        "stock": 8
      },
      {
        "id": "v4-2",
        "size": "M",
        "color": "Black",
        "price": 475000,
        "compareAtPrice": 555000,
        "stock": 9
      },
      {
        "id": "v4-3",
        "size": "L",
        "color": "White",
        "price": 485000,
        "compareAtPrice": 555000,
        "stock": 10
      },
      {
        "id": "v4-4",
        "size": "XL",
        "color": "Stone",
        "price": 495000,
        "compareAtPrice": 555000,
        "stock": 5
      }
    ]
  },
  {
    "id": "p5",
    "slug": "shift-coach-jacket",
    "title": "Shift Coach Jacket",
    "category": "Tops",
    "collection": "Quiet Motion",
    "shortDescription": "Shift Coach Jacket mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Shift Coach Jacket là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "new",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Shift Coach Jacket</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Shift Coach Jacket</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Shift Coach Jacket</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": true,
    "isBestSeller": true,
    "variants": [
      {
        "id": "v5-1",
        "size": "S",
        "color": "Black",
        "price": 490000,
        "compareAtPrice": null,
        "stock": 9
      },
      {
        "id": "v5-2",
        "size": "M",
        "color": "White",
        "price": 500000,
        "compareAtPrice": null,
        "stock": 10
      },
      {
        "id": "v5-3",
        "size": "L",
        "color": "Stone",
        "price": 510000,
        "compareAtPrice": null,
        "stock": 5
      },
      {
        "id": "v5-4",
        "size": "XL",
        "color": "Olive",
        "price": 520000,
        "compareAtPrice": null,
        "stock": 0
      }
    ]
  },
  {
    "id": "p6",
    "slug": "echo-box-tee",
    "title": "Echo Box Tee",
    "category": "Bottoms",
    "collection": "Studio Uniform",
    "shortDescription": "Echo Box Tee mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Echo Box Tee là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "core",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Echo Box Tee</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Echo Box Tee</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Echo Box Tee</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": false,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v6-1",
        "size": "S",
        "color": "White",
        "price": 515000,
        "compareAtPrice": null,
        "stock": 10
      },
      {
        "id": "v6-2",
        "size": "M",
        "color": "Stone",
        "price": 525000,
        "compareAtPrice": null,
        "stock": 5
      },
      {
        "id": "v6-3",
        "size": "L",
        "color": "Olive",
        "price": 535000,
        "compareAtPrice": null,
        "stock": 0
      },
      {
        "id": "v6-4",
        "size": "XL",
        "color": "Black",
        "price": 545000,
        "compareAtPrice": null,
        "stock": 7
      }
    ]
  },
  {
    "id": "p7",
    "slug": "transit-shorts",
    "title": "Transit Shorts",
    "category": "Outerwear",
    "collection": "Shadow Signal",
    "shortDescription": "Transit Shorts mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Transit Shorts là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "new",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Transit Shorts</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Transit Shorts</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Transit Shorts</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": true,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v7-1",
        "size": "S",
        "color": "Stone",
        "price": 540000,
        "compareAtPrice": 630000,
        "stock": 5
      },
      {
        "id": "v7-2",
        "size": "M",
        "color": "Olive",
        "price": 550000,
        "compareAtPrice": 630000,
        "stock": 0
      },
      {
        "id": "v7-3",
        "size": "L",
        "color": "Black",
        "price": 560000,
        "compareAtPrice": 630000,
        "stock": 7
      },
      {
        "id": "v7-4",
        "size": "XL",
        "color": "White",
        "price": 570000,
        "compareAtPrice": 630000,
        "stock": 8
      }
    ]
  },
  {
    "id": "p8",
    "slug": "frame-zip-hoodie",
    "title": "Frame Zip Hoodie",
    "category": "Polo",
    "collection": "Quiet Motion",
    "shortDescription": "Frame Zip Hoodie mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Frame Zip Hoodie là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "core",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Frame Zip Hoodie</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Frame Zip Hoodie</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Frame Zip Hoodie</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": false,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v8-1",
        "size": "S",
        "color": "Olive",
        "price": 565000,
        "compareAtPrice": null,
        "stock": 0
      },
      {
        "id": "v8-2",
        "size": "M",
        "color": "Black",
        "price": 575000,
        "compareAtPrice": null,
        "stock": 7
      },
      {
        "id": "v8-3",
        "size": "L",
        "color": "White",
        "price": 585000,
        "compareAtPrice": null,
        "stock": 8
      },
      {
        "id": "v8-4",
        "size": "XL",
        "color": "Stone",
        "price": 595000,
        "compareAtPrice": null,
        "stock": 9
      }
    ]
  },
  {
    "id": "p9",
    "slug": "dust-pleat-pants",
    "title": "Dust Pleat Pants",
    "category": "Tops",
    "collection": "Studio Uniform",
    "shortDescription": "Dust Pleat Pants mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Dust Pleat Pants là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "new",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Dust Pleat Pants</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Dust Pleat Pants</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Dust Pleat Pants</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": true,
    "isBestSeller": true,
    "variants": [
      {
        "id": "v9-1",
        "size": "S",
        "color": "Black",
        "price": 590000,
        "compareAtPrice": null,
        "stock": 7
      },
      {
        "id": "v9-2",
        "size": "M",
        "color": "White",
        "price": 600000,
        "compareAtPrice": null,
        "stock": 8
      },
      {
        "id": "v9-3",
        "size": "L",
        "color": "Stone",
        "price": 610000,
        "compareAtPrice": null,
        "stock": 9
      },
      {
        "id": "v9-4",
        "size": "XL",
        "color": "Olive",
        "price": 620000,
        "compareAtPrice": null,
        "stock": 10
      }
    ]
  },
  {
    "id": "p10",
    "slug": "noir-overshirt",
    "title": "Noir Overshirt",
    "category": "Bottoms",
    "collection": "Shadow Signal",
    "shortDescription": "Noir Overshirt mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Noir Overshirt là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "core",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Noir Overshirt</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Noir Overshirt</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Noir Overshirt</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": false,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v10-1",
        "size": "S",
        "color": "White",
        "price": 615000,
        "compareAtPrice": 705000,
        "stock": 8
      },
      {
        "id": "v10-2",
        "size": "M",
        "color": "Stone",
        "price": 625000,
        "compareAtPrice": 705000,
        "stock": 9
      },
      {
        "id": "v10-3",
        "size": "L",
        "color": "Olive",
        "price": 635000,
        "compareAtPrice": 705000,
        "stock": 10
      },
      {
        "id": "v10-4",
        "size": "XL",
        "color": "Black",
        "price": 645000,
        "compareAtPrice": 705000,
        "stock": 5
      }
    ]
  },
  {
    "id": "p11",
    "slug": "quiet-polo-knit",
    "title": "Quiet Polo Knit",
    "category": "Outerwear",
    "collection": "Quiet Motion",
    "shortDescription": "Quiet Polo Knit mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Quiet Polo Knit là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "new",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Quiet Polo Knit</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Quiet Polo Knit</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Quiet Polo Knit</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": true,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v11-1",
        "size": "S",
        "color": "Stone",
        "price": 640000,
        "compareAtPrice": null,
        "stock": 9
      },
      {
        "id": "v11-2",
        "size": "M",
        "color": "Olive",
        "price": 650000,
        "compareAtPrice": null,
        "stock": 10
      },
      {
        "id": "v11-3",
        "size": "L",
        "color": "Black",
        "price": 660000,
        "compareAtPrice": null,
        "stock": 5
      },
      {
        "id": "v11-4",
        "size": "XL",
        "color": "White",
        "price": 670000,
        "compareAtPrice": null,
        "stock": 6
      }
    ]
  },
  {
    "id": "p12",
    "slug": "field-cargo-shorts",
    "title": "Field Cargo Shorts",
    "category": "Polo",
    "collection": "Studio Uniform",
    "shortDescription": "Field Cargo Shorts mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Field Cargo Shorts là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "core",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Field Cargo Shorts</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Field Cargo Shorts</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Field Cargo Shorts</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": false,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v12-1",
        "size": "S",
        "color": "Olive",
        "price": 665000,
        "compareAtPrice": null,
        "stock": 10
      },
      {
        "id": "v12-2",
        "size": "M",
        "color": "Black",
        "price": 675000,
        "compareAtPrice": null,
        "stock": 5
      },
      {
        "id": "v12-3",
        "size": "L",
        "color": "White",
        "price": 685000,
        "compareAtPrice": null,
        "stock": 6
      },
      {
        "id": "v12-4",
        "size": "XL",
        "color": "Stone",
        "price": 695000,
        "compareAtPrice": null,
        "stock": 0
      }
    ]
  },
  {
    "id": "p13",
    "slug": "static-long-sleeve",
    "title": "Static Long Sleeve",
    "category": "Tops",
    "collection": "Shadow Signal",
    "shortDescription": "Static Long Sleeve mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Static Long Sleeve là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "new",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Static Long Sleeve</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Static Long Sleeve</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Static Long Sleeve</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": true,
    "isBestSeller": true,
    "variants": [
      {
        "id": "v13-1",
        "size": "S",
        "color": "Black",
        "price": 690000,
        "compareAtPrice": 780000,
        "stock": 5
      },
      {
        "id": "v13-2",
        "size": "M",
        "color": "White",
        "price": 700000,
        "compareAtPrice": 780000,
        "stock": 6
      },
      {
        "id": "v13-3",
        "size": "L",
        "color": "Stone",
        "price": 710000,
        "compareAtPrice": 780000,
        "stock": 0
      },
      {
        "id": "v13-4",
        "size": "XL",
        "color": "Olive",
        "price": 720000,
        "compareAtPrice": 780000,
        "stock": 8
      }
    ]
  },
  {
    "id": "p14",
    "slug": "trace-denim-jacket",
    "title": "Trace Denim Jacket",
    "category": "Bottoms",
    "collection": "Quiet Motion",
    "shortDescription": "Trace Denim Jacket mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Trace Denim Jacket là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "core",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Trace Denim Jacket</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Trace Denim Jacket</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Trace Denim Jacket</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": false,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v14-1",
        "size": "S",
        "color": "White",
        "price": 715000,
        "compareAtPrice": null,
        "stock": 6
      },
      {
        "id": "v14-2",
        "size": "M",
        "color": "Stone",
        "price": 725000,
        "compareAtPrice": null,
        "stock": 0
      },
      {
        "id": "v14-3",
        "size": "L",
        "color": "Olive",
        "price": 735000,
        "compareAtPrice": null,
        "stock": 8
      },
      {
        "id": "v14-4",
        "size": "XL",
        "color": "Black",
        "price": 745000,
        "compareAtPrice": null,
        "stock": 9
      }
    ]
  },
  {
    "id": "p15",
    "slug": "layer-tee",
    "title": "Layer Tee",
    "category": "Outerwear",
    "collection": "Studio Uniform",
    "shortDescription": "Layer Tee mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Layer Tee là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "new",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Layer Tee</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Layer Tee</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Layer Tee</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": true,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v15-1",
        "size": "S",
        "color": "Stone",
        "price": 740000,
        "compareAtPrice": null,
        "stock": 0
      },
      {
        "id": "v15-2",
        "size": "M",
        "color": "Olive",
        "price": 750000,
        "compareAtPrice": null,
        "stock": 8
      },
      {
        "id": "v15-3",
        "size": "L",
        "color": "Black",
        "price": 760000,
        "compareAtPrice": null,
        "stock": 9
      },
      {
        "id": "v15-4",
        "size": "XL",
        "color": "White",
        "price": 770000,
        "compareAtPrice": null,
        "stock": 10
      }
    ]
  },
  {
    "id": "p16",
    "slug": "contour-sweatpants",
    "title": "Contour Sweatpants",
    "category": "Polo",
    "collection": "Shadow Signal",
    "shortDescription": "Contour Sweatpants mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Contour Sweatpants là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "core",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Contour Sweatpants</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Contour Sweatpants</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Contour Sweatpants</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": false,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v16-1",
        "size": "S",
        "color": "Olive",
        "price": 765000,
        "compareAtPrice": 855000,
        "stock": 8
      },
      {
        "id": "v16-2",
        "size": "M",
        "color": "Black",
        "price": 775000,
        "compareAtPrice": 855000,
        "stock": 9
      },
      {
        "id": "v16-3",
        "size": "L",
        "color": "White",
        "price": 785000,
        "compareAtPrice": 855000,
        "stock": 10
      },
      {
        "id": "v16-4",
        "size": "XL",
        "color": "Stone",
        "price": 795000,
        "compareAtPrice": 855000,
        "stock": 5
      }
    ]
  },
  {
    "id": "p17",
    "slug": "slate-utility-shirt",
    "title": "Slate Utility Shirt",
    "category": "Tops",
    "collection": "Quiet Motion",
    "shortDescription": "Slate Utility Shirt mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Slate Utility Shirt là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "new",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Slate Utility Shirt</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Slate Utility Shirt</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Slate Utility Shirt</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": true,
    "isBestSeller": true,
    "variants": [
      {
        "id": "v17-1",
        "size": "S",
        "color": "Black",
        "price": 790000,
        "compareAtPrice": null,
        "stock": 9
      },
      {
        "id": "v17-2",
        "size": "M",
        "color": "White",
        "price": 800000,
        "compareAtPrice": null,
        "stock": 10
      },
      {
        "id": "v17-3",
        "size": "L",
        "color": "Stone",
        "price": 810000,
        "compareAtPrice": null,
        "stock": 5
      },
      {
        "id": "v17-4",
        "size": "XL",
        "color": "Olive",
        "price": 820000,
        "compareAtPrice": null,
        "stock": 6
      }
    ]
  },
  {
    "id": "p18",
    "slug": "signal-windbreaker",
    "title": "Signal Windbreaker",
    "category": "Bottoms",
    "collection": "Studio Uniform",
    "shortDescription": "Signal Windbreaker mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Signal Windbreaker là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "core",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Signal Windbreaker</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Signal Windbreaker</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Signal Windbreaker</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": false,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v18-1",
        "size": "S",
        "color": "White",
        "price": 815000,
        "compareAtPrice": null,
        "stock": 10
      },
      {
        "id": "v18-2",
        "size": "M",
        "color": "Stone",
        "price": 825000,
        "compareAtPrice": null,
        "stock": 5
      },
      {
        "id": "v18-3",
        "size": "L",
        "color": "Olive",
        "price": 835000,
        "compareAtPrice": null,
        "stock": 6
      },
      {
        "id": "v18-4",
        "size": "XL",
        "color": "Black",
        "price": 845000,
        "compareAtPrice": null,
        "stock": 7
      }
    ]
  },
  {
    "id": "p19",
    "slug": "form-tee",
    "title": "Form Tee",
    "category": "Outerwear",
    "collection": "Shadow Signal",
    "shortDescription": "Form Tee mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Form Tee là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "new",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Form Tee</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Form Tee</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Form Tee</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": true,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v19-1",
        "size": "S",
        "color": "Stone",
        "price": 840000,
        "compareAtPrice": 930000,
        "stock": 5
      },
      {
        "id": "v19-2",
        "size": "M",
        "color": "Olive",
        "price": 850000,
        "compareAtPrice": 930000,
        "stock": 6
      },
      {
        "id": "v19-3",
        "size": "L",
        "color": "Black",
        "price": 860000,
        "compareAtPrice": 930000,
        "stock": 7
      },
      {
        "id": "v19-4",
        "size": "XL",
        "color": "White",
        "price": 870000,
        "compareAtPrice": 930000,
        "stock": 0
      }
    ]
  },
  {
    "id": "p20",
    "slug": "transit-trousers",
    "title": "Transit Trousers",
    "category": "Polo",
    "collection": "Quiet Motion",
    "shortDescription": "Transit Trousers mang tinh thần streetwear tối giản, phom rộng hiện đại.",
    "description": "Transit Trousers là thiết kế chủ lực của SONGO, tập trung vào chất liệu ổn định phom, bề mặt sạch và chi tiết tối giản theo tinh thần fashion studio.",
    "material": "Cotton heavyweight / nylon blend tuỳ thiết kế",
    "fit": "Relaxed / boxy fit",
    "care": "Giặt lạnh, lộn trái, không sấy nhiệt cao",
    "tags": [
      "core",
      "streetwear",
      "unisex"
    ],
    "images": [
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23efede7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Transit Trousers</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23d9d3c7'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='black'>Transit Trousers</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='black'>SONGO editorial mock</text></svg>",
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1500'><rect width='100%' height='100%' fill='%23111111'/><text x='50%' y='48%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='56' fill='white'>Transit Trousers</text><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='26' fill='white'>SONGO editorial mock</text></svg>"
    ],
    "isNew": false,
    "isBestSeller": false,
    "variants": [
      {
        "id": "v20-1",
        "size": "S",
        "color": "Olive",
        "price": 865000,
        "compareAtPrice": null,
        "stock": 6
      },
      {
        "id": "v20-2",
        "size": "M",
        "color": "Black",
        "price": 875000,
        "compareAtPrice": null,
        "stock": 7
      },
      {
        "id": "v20-3",
        "size": "L",
        "color": "White",
        "price": 885000,
        "compareAtPrice": null,
        "stock": 0
      },
      {
        "id": "v20-4",
        "size": "XL",
        "color": "Stone",
        "price": 895000,
        "compareAtPrice": null,
        "stock": 9
      }
    ]
  }
];

export const collections = ['Shadow Signal','Quiet Motion','Studio Uniform'];
export const categories = ['Tops','Bottoms','Outerwear','Polo'];

export const stores: StoreBranch[] = [
  {
    "id": "s1",
    "name": "SONGO Saigon Flagship",
    "address": "12 Nguyen Hue, Q1, TP.HCM",
    "hotline": "0901 000 001",
    "hours": "10:00 - 22:00",
    "mapUrl": "https://maps.google.com"
  },
  {
    "id": "s2",
    "name": "SONGO Thao Dien",
    "address": "88 Xuan Thuy, TP. Thu Duc",
    "hotline": "0901 000 002",
    "hours": "10:00 - 22:00",
    "mapUrl": "https://maps.google.com"
  },
  {
    "id": "s3",
    "name": "SONGO Hanoi Concept",
    "address": "21 Trang Tien, Hoan Kiem, Ha Noi",
    "hotline": "0901 000 003",
    "hours": "09:30 - 21:30",
    "mapUrl": "https://maps.google.com"
  },
  {
    "id": "s4",
    "name": "SONGO Da Nang",
    "address": "05 Bach Dang, Hai Chau, Da Nang",
    "hotline": "0901 000 004",
    "hours": "10:00 - 21:30",
    "mapUrl": "https://maps.google.com"
  }
];
