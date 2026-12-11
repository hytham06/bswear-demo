// Auto-generated from live B's Wear Shopify catalog (https://bswearofficial.com/products.json)

export type GenderCollection = "him" | "her";

export interface BswearProduct {
  id: number;
  handle: string;
  title: string;
  category: string;
  price: number;
  sizes: string[];
  colors: string[];
  image: string;
  images: string[];
  url: string;
}

export interface LookGarment {
  productId: number;
  role: "JACKET" | "TOP" | "PANTS";
  hotspot: {
    x: number; // percentage from left (0-100)
    y: number; // percentage from top (0-100)
  };
  defaultSize: string;
}

export interface CuratedLook {
  id: string;
  slug: string;
  indexLabel: string;
  name: string;
  subtitle: string;
  season: string;
  cutoutImage: string;
  items: LookGarment[];
}

export function formatJod(amount: number): string {
  return `${Math.round(amount)} JOD`;
}

export const BSWEAR_PRODUCTS: BswearProduct[] = [
  {
    "id": 15604567048436,
    "handle": "gym-pant",
    "title": "Printed Fleece Pant",
    "category": "PANTS",
    "price": 22,
    "sizes": [
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "White"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-2_0005_Straighten_and_smooth_the_trouser_silhouette_while_preserving_the_exact_original_dark_blue_mottled_fabri.jpg?v=1796382535",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-2_0005_Straighten_and_smooth_the_trouser_silhouette_while_preserving_the_exact_original_dark_blue_mottled_fabri.jpg?v=1796382535",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-2_0002_IMG_9914.jpg?v=1796382534",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-2_0004_IMG_9912.jpg?v=1796382535",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-2_0003_IMG_9913.jpg?v=1796382535"
    ],
    "url": "https://bswearofficial.com/products/gym-pant"
  },
  {
    "id": 15604705919220,
    "handle": "womens-essential-heavyweight-hoodie",
    "title": "Women's Essential Heavyweight Hoodie",
    "category": "JACKET",
    "price": 35,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Burgundy",
      "Black",
      "Gray",
      "Dark Gray"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-3_0019_IMG_9790.jpg?v=1796339201",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-3_0019_IMG_9790.jpg?v=1796339201",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-3_0018_IMG_9791.jpg?v=1796339202",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-3_0020_IMG_9788.jpg?v=1796339202",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-3_0016_IMG_9795.jpg?v=1796339201"
    ],
    "url": "https://bswearofficial.com/products/womens-essential-heavyweight-hoodie"
  },
  {
    "id": 15604579729652,
    "handle": "cropped-leather-effect-jacket",
    "title": "Cropped Leather Effect Jacket",
    "category": "JACKET",
    "price": 54,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Red",
      "White",
      "Pink"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-1_0007_IMG_9776_9e5a4601-2742-46d9-93c3-e0ea1eebdf02.jpg?v=1796338809",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-1_0007_IMG_9776_9e5a4601-2742-46d9-93c3-e0ea1eebdf02.jpg?v=1796338809",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-1_0008_IMG_9773_7307f61a-126f-4743-9257-0a706a067ddb.jpg?v=1796338809",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-1_0006_IMG_9777_1be09f68-9d8f-418a-b11b-71e8a8954bf8.jpg?v=1796338809",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-1_0005_IMG_9779_be5ddc0b-7856-4c91-874d-87944f1394ee.jpg?v=1796338809"
    ],
    "url": "https://bswearofficial.com/products/cropped-leather-effect-jacket"
  },
  {
    "id": 15604577370356,
    "handle": "leather-effect-jacket",
    "title": "Leather Effect Jacket",
    "category": "JACKET",
    "price": 49,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Red",
      "White"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-1_0026_IMG_9748_4969d140-6f17-4bae-a1ef-1d1ffba15eea.jpg?v=1796338544",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-1_0026_IMG_9748_4969d140-6f17-4bae-a1ef-1d1ffba15eea.jpg?v=1796338544",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-1_0027_IMG_9746_155f3c38-4140-48af-aec7-c5a9e3862ddb.jpg?v=1796338544",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-1_0025_IMG_9749_6dbdebbe-10b1-442d-b5c2-44aafa0f014d.jpg?v=1796338544",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-1_0023_IMG_9752_c38d3317-eccc-4ef1-832d-1575314b86f2.jpg?v=1796338544"
    ],
    "url": "https://bswearofficial.com/products/leather-effect-jacket"
  },
  {
    "id": 15604573044980,
    "handle": "hoodie",
    "title": "Basic Heavyweight Hoodie",
    "category": "JACKET",
    "price": 35,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Gray",
      "Burgundy",
      "Dark Gray"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-6_0013_IMG_9884.jpg?v=1796340600",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-6_0013_IMG_9884.jpg?v=1796340600",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-6_0012_IMG_9885.jpg?v=1796340599",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-6_0011_IMG_9886.jpg?v=1796340600",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-6_0014_IMG_9888.jpg?v=1796340599"
    ],
    "url": "https://bswearofficial.com/products/hoodie"
  },
  {
    "id": 15604570390772,
    "handle": "wool-jacket-1",
    "title": "Wool Jacket",
    "category": "JACKET",
    "price": 42,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Burgundy",
      "Beige",
      "Brown"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-4_0008_IMG_9857.jpg?v=1796340236",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-4_0008_IMG_9857.jpg?v=1796340236",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-4_0006_IMG_9861.jpg?v=1796340236",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-4_0009_IMG_9864.jpg?v=1796340236",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Untitled-5_0000_IMG_9866.jpg?v=1796340236"
    ],
    "url": "https://bswearofficial.com/products/wool-jacket-1"
  },
  {
    "id": 15589277991156,
    "handle": "men-set",
    "title": "Regular Fit Tracksuit Trousers",
    "category": "PANTS",
    "price": 29,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Brown",
      "Black",
      "Gray"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_8df4477d-0a88-4239-a5a9-d7bd2bdd54a4.jpg?v=1796077615",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_8df4477d-0a88-4239-a5a9-d7bd2bdd54a4.jpg?v=1796077615",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_7a0abc43-7d39-4a1d-8e0d-b732083c799e.jpg?v=1796077615",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_b9eca5ef-932e-444c-9084-2ba9c6fc8703.jpg?v=1796077614",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_f5be8aae-c2bd-4c46-9b03-f35017c66387.jpg?v=1796077615"
    ],
    "url": "https://bswearofficial.com/products/men-set"
  },
  {
    "id": 15589360173300,
    "handle": "set-jacket",
    "title": "Regular Fit Tracksuit Jacket",
    "category": "JACKET",
    "price": 35,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Brown",
      "Black",
      "Gray"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_e563d2eb-9ad7-425f-a974-4db21da409c2.jpg?v=1796372866",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_e563d2eb-9ad7-425f-a974-4db21da409c2.jpg?v=1796372866",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_1e4df75f-8b83-4af5-9344-a419b0140846.jpg?v=1796077615",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_51111958-3808-4d7d-aa6e-86c372cf6992.jpg?v=1796077615",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_1c432e8b-2cea-4bc2-ac7e-3fd79f54d466.jpg?v=1796077615"
    ],
    "url": "https://bswearofficial.com/products/set-jacket"
  },
  {
    "id": 15589277729012,
    "handle": "cardigan-jacket",
    "title": "Viscose Rib Knit Zip Up Cardigan",
    "category": "JACKET",
    "price": 39,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Brown",
      "Navy"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_d821e825-847d-417b-8e33-3716d84b7bca.jpg?v=1796077611",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_d821e825-847d-417b-8e33-3716d84b7bca.jpg?v=1796077611",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_0c113b86-33f2-4adb-bf6b-070b7da0c3f3.jpg?v=1796077612",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_451abab8-d9fa-46f4-8ed8-9038534ede34.jpg?v=1796077611",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_5eb07994-276a-44c5-a624-0888c19668eb.jpg?v=1796077611"
    ],
    "url": "https://bswearofficial.com/products/cardigan-jacket"
  },
  {
    "id": 15589277761780,
    "handle": "flow-shirt",
    "title": "Unfinished Crewneck Sweatshirt",
    "category": "TOP",
    "price": 24,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "White"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_444b33e6-fbe9-44ab-b4a0-5562d974608b.jpg?v=1796077612",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_444b33e6-fbe9-44ab-b4a0-5562d974608b.jpg?v=1796077612",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_abca5029-a66d-44ca-8559-3862acaf98a5.jpg?v=1796077612",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_054d9685-e3bd-45a1-a9e4-7caba02f4f8d.jpg?v=1796077612",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_0a224b75-8179-4226-aa9c-a3eb6ad7270a.jpg?v=1796077612"
    ],
    "url": "https://bswearofficial.com/products/flow-shirt"
  },
  {
    "id": 15589267964148,
    "handle": "patterned-pants",
    "title": "Buffalo Check Fleece Pants",
    "category": "PANTS",
    "price": 21,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_ebc50477-bb9d-462f-a420-77fc06cc02f1.jpg?v=1796077244",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_ebc50477-bb9d-462f-a420-77fc06cc02f1.jpg?v=1796077244",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_07f9cee9-f567-4da1-873a-99f90eb83270.jpg?v=1796077243",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/download_52d63dab-7c55-4d17-bf4c-193d05d15ee3.jpg?v=1796077243"
    ],
    "url": "https://bswearofficial.com/products/patterned-pants"
  },
  {
    "id": 15472646684916,
    "handle": "half-zip-knit-sweater",
    "title": "Half-Zip Knit Sweater",
    "category": "TOP",
    "price": 24,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige",
      "Dark Gray",
      "Gray",
      "Honey brown",
      "Burgundy"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2746_6ade5da0-5ec7-465d-ace3-b6e7407d5592.jpg?v=1793371205",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2746_6ade5da0-5ec7-465d-ace3-b6e7407d5592.jpg?v=1793371205",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2747_e03cb0ae-8340-4770-a742-5d3636f4b424.jpg?v=1793371205",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2756_26bf6986-bd26-4c13-b476-7c125841a609.jpg?v=1793371206",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2761_fbee24fd-287f-4a6f-a382-6f11142bbfe2.jpg?v=1793371205"
    ],
    "url": "https://bswearofficial.com/products/half-zip-knit-sweater"
  },
  {
    "id": 15472644292852,
    "handle": "teddy-jacket",
    "title": "Teddy Jacket",
    "category": "JACKET",
    "price": 29,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Navy",
      "Beige"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2610.jpg?v=1793371963",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2610.jpg?v=1793371963",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2632.jpg?v=1793371963",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2627.jpg?v=1793371964",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2630.jpg?v=1793371964"
    ],
    "url": "https://bswearofficial.com/products/teddy-jacket"
  },
  {
    "id": 15472643408116,
    "handle": "slim-fit-basic-t-shirt",
    "title": "Slim Fit Basic T-shirt",
    "category": "TOP",
    "price": 18,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "White"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2837.jpg?v=1793369362",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2837.jpg?v=1793369362",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2838.jpg?v=1793369362",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2839.jpg?v=1793369362",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2848.jpg?v=1793369362"
    ],
    "url": "https://bswearofficial.com/products/slim-fit-basic-t-shirt"
  },
  {
    "id": 15472627745012,
    "handle": "active-zip-jacket",
    "title": "Active Zip Jacket",
    "category": "JACKET",
    "price": 21,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "BLACK",
      "Navy",
      "Gray"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2553.jpg?v=1793372035",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2553.jpg?v=1793372035",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2547.jpg?v=1793372035",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2546.jpg?v=1793372036",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2563.jpg?v=1793372035"
    ],
    "url": "https://bswearofficial.com/products/active-zip-jacket"
  },
  {
    "id": 15470544945396,
    "handle": "winter-sweatpants",
    "title": "Winter Sweatpants",
    "category": "PANTS",
    "price": 24,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Navy",
      "Black"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2576.jpg?v=1793375899",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2576.jpg?v=1793375899",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2568.jpg?v=1793372092",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2571.jpg?v=1793372092",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2575.jpg?v=1793372092"
    ],
    "url": "https://bswearofficial.com/products/winter-sweatpants"
  },
  {
    "id": 15470510702836,
    "handle": "heavyweight-zip-jacket",
    "title": "Heavyweight Zip Jacket",
    "category": "JACKET",
    "price": 34,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Gray",
      "Burgundy",
      "Brown",
      "BLACK",
      "Beige",
      "oliva"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2902.jpg?v=1793371546",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2902.jpg?v=1793371546",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2890.jpg?v=1793371546",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2904.jpg?v=1793371546",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2944.jpg?v=1793377652"
    ],
    "url": "https://bswearofficial.com/products/heavyweight-zip-jacket"
  },
  {
    "id": 15468744114420,
    "handle": "henley-shirt",
    "title": "Henley Shirt",
    "category": "TOP",
    "price": 26,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "oliva",
      "Burgundy",
      "Beige",
      "BLACK",
      "Brown",
      "Mocha Brown"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2669_ee6ed0ca-4ac1-49aa-8de2-ea59e34d99aa.jpg?v=1793369169",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2669_ee6ed0ca-4ac1-49aa-8de2-ea59e34d99aa.jpg?v=1793369169",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2676_d818002e-68c4-4bb4-8f99-2c0a5ae4e5ca.jpg?v=1793369169",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2677_571c279a-2bbe-4fd7-a6d5-71530de0df3c.jpg?v=1793369169",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2671_c95cabe4-9647-4b62-bb57-ba1e0a9084fc.jpg?v=1793369169"
    ],
    "url": "https://bswearofficial.com/products/henley-shirt"
  },
  {
    "id": 9638478053620,
    "handle": "birkenstock-is-open",
    "title": "Birkenstock Arizona",
    "category": "FOOTWEAR",
    "price": 35,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG-5614.jpg?v=1790027326",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG-5614.jpg?v=1790027326",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG-5616.jpg?v=1790027326",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG-5615.jpg?v=1790027326",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG-5613.jpg?v=1790027326"
    ],
    "url": "https://bswearofficial.com/products/birkenstock-is-open"
  },
  {
    "id": 9637224382708,
    "handle": "birkenstock",
    "title": "Birkenstock Boston",
    "category": "FOOTWEAR",
    "price": 35,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige",
      "Black",
      "Brown",
      "Dark Beige"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Gemini_Generated_Image_2xczae2xczae2xcz.jpg?v=1788270331",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Gemini_Generated_Image_2xczae2xczae2xcz.jpg?v=1788270331",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/birkan6.jpg?v=1788192441",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/birkan5.jpg?v=1788192441",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Gemini_Generated_Image_qps5pjqps5pjqps5.jpg?v=1788270168"
    ],
    "url": "https://bswearofficial.com/products/birkenstock"
  },
  {
    "id": 9554020499700,
    "handle": "tank-tob",
    "title": "Tank Top",
    "category": "TOP",
    "price": 12,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige",
      "BLACK",
      "Dark Gray",
      "Light gray",
      "Brown"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709145.jpg?v=1784287323",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709145.jpg?v=1784287323",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709153.jpg?v=1784287323",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709161_0ebe2b98-f59e-492f-8efe-e8b5b6fdcb82.jpg?v=1784287323",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709173_1dee5e10-d638-43f1-a64f-9e7b142e49cb.jpg?v=1784287323"
    ],
    "url": "https://bswearofficial.com/products/tank-tob"
  },
  {
    "id": 9553729847540,
    "handle": "bs-pant",
    "title": "B's Pant",
    "category": "PANTS",
    "price": 18,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Brown",
      "Black",
      "Off White",
      "Olive Green",
      "Gray",
      "oliva"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709559_3b1990f2-cb27-42a8-8baf-56d7f58093d6.jpg?v=1784286336",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709559_3b1990f2-cb27-42a8-8baf-56d7f58093d6.jpg?v=1784286336",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709564_35a72598-b8e8-4cdb-8f94-f9e3867b3d3e.jpg?v=1784286336",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709571_ac3bba39-d940-46ac-994c-403b5bafd499.jpg?v=1784286424",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709578_9603f3ed-9afa-436d-8d40-3bc9adfd0dc0.jpg?v=1784286422"
    ],
    "url": "https://bswearofficial.com/products/bs-pant"
  },
  {
    "id": 9554026856692,
    "handle": "boxy-fit-t-shirt",
    "title": "Boxy Fit T-shirt",
    "category": "TOP",
    "price": 15,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige",
      "Olive Green",
      "Black",
      "Blue",
      "White",
      "Green"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709508_9b4b6e93-8f1d-4d34-913b-3e0adfffd440.jpg?v=1784285714",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709508_9b4b6e93-8f1d-4d34-913b-3e0adfffd440.jpg?v=1784285714",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709513_729b69ea-3414-49f4-ad37-46c6fd0e6061.jpg?v=1784285714",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709515_5207fb8e-07aa-4aa2-87e3-5d0939c025c5.jpg?v=1784285714",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709518_d3d108b3-419d-45fe-bd6b-9355b1c9e0d4.jpg?v=1784285714"
    ],
    "url": "https://bswearofficial.com/products/boxy-fit-t-shirt"
  },
  {
    "id": 9553743282420,
    "handle": "sleeveless-top-and-wide-leg-pants",
    "title": "Sleeveless Top and Wide-Leg Pants",
    "category": "PANTS",
    "price": 29,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Blue",
      "Burgundy",
      "Beige"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA708670.jpg?v=1784131963",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA708670.jpg?v=1784131963",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA708675.jpg?v=1784131963",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA708679.jpg?v=1784131963",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA708724.jpg?v=1784132003"
    ],
    "url": "https://bswearofficial.com/products/sleeveless-top-and-wide-leg-pants"
  },
  {
    "id": 9480602910964,
    "handle": "ringer",
    "title": "Ringer T-shirt",
    "category": "TOP",
    "price": 12,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "white-blue",
      "burgundy-white",
      "Black-burgundy",
      "white-black",
      "black-green",
      "Navy",
      "white-green",
      "black-white"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/DSC07894.jpg?v=1780168391",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/DSC07894.jpg?v=1780168391",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/DSC07899.jpg?v=1780168391",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/DSC07904.png?v=1780165401",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/DSC07910.jpg?v=1780168391"
    ],
    "url": "https://bswearofficial.com/products/ringer"
  },
  {
    "id": 8935295647988,
    "handle": "racing-caps",
    "title": "Racing Caps",
    "category": "ACCESSORIES",
    "price": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ferrari black",
      "Porsche",
      "BMW",
      "Mercedes",
      "Redbull",
      "Ferrari red"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Artboard2.png?v=1736235612",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/Artboard2.png?v=1736235612",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/bmwcap_post.png?v=1736235612",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/ferarriblackcap_post.png?v=1736235612",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/mercedescap_pos2t.png?v=1736235612"
    ],
    "url": "https://bswearofficial.com/products/racing-caps"
  },
  {
    "id": 9437053911284,
    "handle": "classic-polo",
    "title": "Classic Polo T-shirt",
    "category": "TOP",
    "price": 24,
    "sizes": [
      "M",
      "L",
      "XL"
    ],
    "colors": [],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9109.jpg?v=1777333535",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9109.jpg?v=1777333535",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9107.jpg?v=1777333535",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9110.jpg?v=1777333531",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9097.jpg?v=1777333492"
    ],
    "url": "https://bswearofficial.com/products/classic-polo"
  },
  {
    "id": 9437080617204,
    "handle": "zip-up-polo",
    "title": "Zip-up Polo T-shirt",
    "category": "TOP",
    "price": 24,
    "sizes": [
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "LIGHT BLUE",
      "White",
      "BLACK",
      "Brown"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9120.jpg?v=1777337923",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9120.jpg?v=1777337923",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9119.jpg?v=1777337921",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9118.jpg?v=1777337922",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9121.jpg?v=1777337920"
    ],
    "url": "https://bswearofficial.com/products/zip-up-polo"
  },
  {
    "id": 9433280545012,
    "handle": "textured-polo",
    "title": "Textured Polo T-shirt",
    "category": "TOP",
    "price": 22,
    "sizes": [
      "M",
      "L",
      "XL"
    ],
    "colors": [],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9042.jpg?v=1777139480",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9042.jpg?v=1777139480",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9041.jpg?v=1777139480",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9040.jpg?v=1777139458",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_9043.jpg?v=1777139478"
    ],
    "url": "https://bswearofficial.com/products/textured-polo"
  },
  {
    "id": 9422593982708,
    "handle": "henley-t-shirt",
    "title": "Henley T-shirt",
    "category": "TOP",
    "price": 14,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Brown",
      "Black",
      "White",
      "Navy",
      "Burgundy",
      "Gray"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709053.jpg?v=1784289393",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709053.jpg?v=1784289393",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709057.jpg?v=1784289395",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709063.jpg?v=1784289392",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/WA709075.jpg?v=1784289394"
    ],
    "url": "https://bswearofficial.com/products/henley-t-shirt"
  },
  {
    "id": 9243510800628,
    "handle": "ferrari-leather",
    "title": "Ferrari Leather Jacket",
    "category": "JACKET",
    "price": 59,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/1A8F2F67-535A-4F99-9E60-70AD4EBFBAC6.png?v=1765800610",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/1A8F2F67-535A-4F99-9E60-70AD4EBFBAC6.png?v=1765800610",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/8C9B374C-7DFB-4D84-90C4-0E59A82E019E.jpg?v=1765800609",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/C6AA24F5-C8E2-408E-ADC7-30F3A080E421.jpg?v=1765800609",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/FC30C540-2948-4B97-9D97-61B5133CCBB9.jpg?v=1765800609"
    ],
    "url": "https://bswearofficial.com/products/ferrari-leather"
  },
  {
    "id": 9242081362164,
    "handle": "cropped-jacket",
    "title": "Cropped Leather Jacket",
    "category": "JACKET",
    "price": 44,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2470.jpg?v=1793371400",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2470.jpg?v=1793371400",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2471.jpg?v=1793371400",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2482.jpg?v=1793371400",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/SAM_2487.jpg?v=1793371400"
    ],
    "url": "https://bswearofficial.com/products/cropped-jacket"
  },
  {
    "id": 9184132333812,
    "handle": "ferrari-pink-jacket",
    "title": "Ferrari Pink Jacket",
    "category": "JACKET",
    "price": 38,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_4576.jpg?v=1761811287",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_4576.jpg?v=1761811287",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_4574_9e3ce310-e923-4c33-9dad-2e472ca7ec3c.jpg?v=1761811287",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_4573.jpg?v=1761811287",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_4575.jpg?v=1761811287"
    ],
    "url": "https://bswearofficial.com/products/ferrari-pink-jacket"
  },
  {
    "id": 9006970798324,
    "handle": "shorts",
    "title": "Shorts",
    "category": "TOP",
    "price": 9,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Beige",
      "Light blue",
      "Navy",
      "Olive Green"
    ],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/f0d31cb9-e0b9-4dc3-8ffa-bf28f81d60b6.jpg?v=1745914248",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/f0d31cb9-e0b9-4dc3-8ffa-bf28f81d60b6.jpg?v=1745914248",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/dbdd2e1f-e0fb-47cd-b8d2-444f461ae56f.jpg?v=1745914248",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/533ec192-09f6-4704-b14c-7f17344a7780.jpg?v=1745914248",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/dd3db58b-b356-4c98-9aae-3da66b7f7c09.jpg?v=1766506626"
    ],
    "url": "https://bswearofficial.com/products/shorts"
  },
  {
    "id": 8942370849012,
    "handle": "ferrari-red-jacket",
    "title": "Ferrari Red Jacket",
    "category": "JACKET",
    "price": 38,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_6694_953dbaca-f434-47b9-bb8e-b1dbbe6ce918.jpg?v=1736850833",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_6694_953dbaca-f434-47b9-bb8e-b1dbbe6ce918.jpg?v=1736850833",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_6688_4dd35d5e-0fac-4eb2-b7ac-089d995fa688.jpg?v=1736850833",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_6690_d240e396-97e2-4004-8a45-bab24480ffeb.jpg?v=1736850833",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_6687_3fb8cffa-52ff-4e65-8d5c-82e2987a7070.jpg?v=1736850833"
    ],
    "url": "https://bswearofficial.com/products/ferrari-red-jacket"
  },
  {
    "id": 8939950538996,
    "handle": "racing-jackets-3",
    "title": "Ferrari Mix Jacket",
    "category": "JACKET",
    "price": 38,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_6677.jpg?v=1736620962",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_6677.jpg?v=1736620962",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_6676.jpg?v=1736620962",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_6683.jpg?v=1736620962",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_6680.jpg?v=1736620962"
    ],
    "url": "https://bswearofficial.com/products/racing-jackets-3"
  },
  {
    "id": 8935315243252,
    "handle": "racing-sweater-jackets-7",
    "title": "Audi Racing Sweater",
    "category": "TOP",
    "price": 28,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2676copy.png?v=1736239571",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2676copy.png?v=1736239571",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2680copy.png?v=1736239571",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2678copy.png?v=1736239571",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/2_562b7396-c95e-4500-9a28-983f91d18dd7.jpg?v=1737623231"
    ],
    "url": "https://bswearofficial.com/products/racing-sweater-jackets-7"
  },
  {
    "id": 8935313637620,
    "handle": "racing-sweater-jackets-5",
    "title": "Tesla Racing Jacket",
    "category": "JACKET",
    "price": 28,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2522copy.png?v=1736239319",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2522copy.png?v=1736239319",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2523copy.png?v=1736239319",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2527copy.png?v=1736239319",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/2_562b7396-c95e-4500-9a28-983f91d18dd7.jpg?v=1737623231"
    ],
    "url": "https://bswearofficial.com/products/racing-sweater-jackets-5"
  },
  {
    "id": 8935312589044,
    "handle": "racing-sweater-jackets-4",
    "title": "Marlboro Racing Jacket",
    "category": "JACKET",
    "price": 28,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2518copy.png?v=1736239096",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2518copy.png?v=1736239096",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2519copy.png?v=1736239096",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2519copy2.png?v=1736239096",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2520copy.png?v=1736239096"
    ],
    "url": "https://bswearofficial.com/products/racing-sweater-jackets-4"
  },
  {
    "id": 8935311868148,
    "handle": "racing-sweater-jackets-3",
    "title": "Mustang Racing Jacket",
    "category": "JACKET",
    "price": 28,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [],
    "image": "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2414copy.png?v=1736238935",
    "images": [
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2414copy.png?v=1736238935",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2416copy.png?v=1736238935",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/IMG_2417copy.png?v=1736238935",
      "https://cdn.shopify.com/s/files/1/0733/6955/1092/files/2_562b7396-c95e-4500-9a28-983f91d18dd7.jpg?v=1737623231"
    ],
    "url": "https://bswearofficial.com/products/racing-sweater-jackets-3"
  }
];

export const PRODUCT_BY_ID: Record<number, BswearProduct> = Object.fromEntries(
  BSWEAR_PRODUCTS.map((product) => [product.id, product])
);

export const HIM_LOOKS: CuratedLook[] = [
  {
    "id": "him-1",
    "slug": "amman-winter",
    "indexLabel": "01",
    "name": "Amman Winter",
    "subtitle": "Structured burgundy wool outerwear over crisp essentials",
    "season": "AW / 26",
    "cutoutImage": "/looks/him-1.png",
    "items": [
      {
        "productId": 15604570390772,
        "role": "JACKET",
        "hotspot": {
          "x": 60,
          "y": 31
        },
        "defaultSize": "L"
      },
      {
        "productId": 15472643408116,
        "role": "TOP",
        "hotspot": {
          "x": 48,
          "y": 34
        },
        "defaultSize": "L"
      },
      {
        "productId": 9553729847540,
        "role": "PANTS",
        "hotspot": {
          "x": 56,
          "y": 64
        },
        "defaultSize": "L"
      }
    ]
  },
  {
    "id": "him-2",
    "slug": "gallery-opening",
    "indexLabel": "02",
    "name": "Gallery Opening",
    "subtitle": "Monochrome rib knit zip silhouette with tailored drape",
    "season": "AW / 26",
    "cutoutImage": "/looks/him-2.png",
    "items": [
      {
        "productId": 15589277729012,
        "role": "JACKET",
        "hotspot": {
          "x": 59,
          "y": 31
        },
        "defaultSize": "M"
      },
      {
        "productId": 15468744114420,
        "role": "TOP",
        "hotspot": {
          "x": 49,
          "y": 21
        },
        "defaultSize": "M"
      },
      {
        "productId": 15589277991156,
        "role": "PANTS",
        "hotspot": {
          "x": 55,
          "y": 65
        },
        "defaultSize": "M"
      }
    ]
  },
  {
    "id": "him-3",
    "slug": "studio-day",
    "indexLabel": "03",
    "name": "Studio Day",
    "subtitle": "Heavyweight zip fleece layered for everyday Amman movement",
    "season": "AW / 26",
    "cutoutImage": "/looks/him-3.png",
    "items": [
      {
        "productId": 15470510702836,
        "role": "JACKET",
        "hotspot": {
          "x": 57,
          "y": 31
        },
        "defaultSize": "L"
      },
      {
        "productId": 9554026856692,
        "role": "TOP",
        "hotspot": {
          "x": 43,
          "y": 28
        },
        "defaultSize": "L"
      },
      {
        "productId": 15470544945396,
        "role": "PANTS",
        "hotspot": {
          "x": 51,
          "y": 66
        },
        "defaultSize": "L"
      }
    ]
  },
  {
    "id": "him-4",
    "slug": "downtown-sharp",
    "indexLabel": "04",
    "name": "Downtown Sharp",
    "subtitle": "Coordinated tonal tracksuit set with heavyweight drape",
    "season": "AW / 26",
    "cutoutImage": "/looks/him-4.png",
    "items": [
      {
        "productId": 15589360173300,
        "role": "JACKET",
        "hotspot": {
          "x": 58,
          "y": 33
        },
        "defaultSize": "L"
      },
      {
        "productId": 15472643408116,
        "role": "TOP",
        "hotspot": {
          "x": 47,
          "y": 26
        },
        "defaultSize": "L"
      },
      {
        "productId": 15589277991156,
        "role": "PANTS",
        "hotspot": {
          "x": 54,
          "y": 66
        },
        "defaultSize": "L"
      }
    ]
  },
  {
    "id": "him-5",
    "slug": "weekend-heavyweight",
    "indexLabel": "05",
    "name": "Weekend Heavyweight",
    "subtitle": "Tactile ribbed half-zip knit paired with relaxed black bottoms",
    "season": "AW / 26",
    "cutoutImage": "/looks/him-5.png",
    "items": [
      {
        "productId": 15472646684916,
        "role": "JACKET",
        "hotspot": {
          "x": 53,
          "y": 33
        },
        "defaultSize": "M"
      },
      {
        "productId": 15589277761780,
        "role": "TOP",
        "hotspot": {
          "x": 44,
          "y": 26
        },
        "defaultSize": "M"
      },
      {
        "productId": 9553729847540,
        "role": "PANTS",
        "hotspot": {
          "x": 51,
          "y": 66
        },
        "defaultSize": "M"
      }
    ]
  }
];

export const HER_LOOKS: CuratedLook[] = [
  {
    "id": "her-1",
    "slug": "amman-chic",
    "indexLabel": "01",
    "name": "Amman Chic",
    "subtitle": "Cropped off-white leather jacket over crisp essential layers",
    "season": "AW / 26",
    "cutoutImage": "/looks/her-1.png",
    "items": [
      {
        "productId": 15604579729652,
        "role": "JACKET",
        "hotspot": {
          "x": 63,
          "y": 34
        },
        "defaultSize": "S"
      },
      {
        "productId": 9554020499700,
        "role": "TOP",
        "hotspot": {
          "x": 52,
          "y": 36
        },
        "defaultSize": "S"
      },
      {
        "productId": 9553729847540,
        "role": "PANTS",
        "hotspot": {
          "x": 58,
          "y": 66
        },
        "defaultSize": "S"
      }
    ]
  },
  {
    "id": "her-2",
    "slug": "minimalist-layers",
    "indexLabel": "02",
    "name": "Minimalist Layers",
    "subtitle": "Oversized heavyweight charcoal fleece paired with dark drape",
    "season": "AW / 26",
    "cutoutImage": "/looks/her-2.png",
    "items": [
      {
        "productId": 15604705919220,
        "role": "JACKET",
        "hotspot": {
          "x": 56,
          "y": 38
        },
        "defaultSize": "M"
      },
      {
        "productId": 9554020499700,
        "role": "TOP",
        "hotspot": {
          "x": 45,
          "y": 30
        },
        "defaultSize": "S"
      },
      {
        "productId": 15589277991156,
        "role": "PANTS",
        "hotspot": {
          "x": 56,
          "y": 70
        },
        "defaultSize": "S"
      }
    ]
  },
  {
    "id": "her-3",
    "slug": "soft-knit",
    "indexLabel": "03",
    "name": "Soft Knit",
    "subtitle": "Fluid burgundy sleeveless co-ord with wide-leg movement",
    "season": "AW / 26",
    "cutoutImage": "/looks/her-3.png",
    "items": [
      {
        "productId": 9553743282420,
        "role": "TOP",
        "hotspot": {
          "x": 49,
          "y": 34
        },
        "defaultSize": "S"
      },
      {
        "productId": 15604577370356,
        "role": "JACKET",
        "hotspot": {
          "x": 61,
          "y": 42
        },
        "defaultSize": "S"
      },
      {
        "productId": 9553729847540,
        "role": "PANTS",
        "hotspot": {
          "x": 52,
          "y": 72
        },
        "defaultSize": "S"
      }
    ]
  },
  {
    "id": "her-4",
    "slug": "downtown-street",
    "indexLabel": "04",
    "name": "Downtown Street",
    "subtitle": "Statement crimson leather outerwear with relaxed dark bottoms",
    "season": "AW / 26",
    "cutoutImage": "/looks/her-4.png",
    "items": [
      {
        "productId": 15604579729652,
        "role": "JACKET",
        "hotspot": {
          "x": 62,
          "y": 46
        },
        "defaultSize": "S"
      },
      {
        "productId": 15472643408116,
        "role": "TOP",
        "hotspot": {
          "x": 48,
          "y": 50
        },
        "defaultSize": "S"
      },
      {
        "productId": 15604567048436,
        "role": "PANTS",
        "hotspot": {
          "x": 52,
          "y": 82
        },
        "defaultSize": "S"
      }
    ]
  },
  {
    "id": "her-5",
    "slug": "evening-sharp",
    "indexLabel": "05",
    "name": "Evening Sharp",
    "subtitle": "Deep burgundy heavyweight silhouette for cool Amman evenings",
    "season": "AW / 26",
    "cutoutImage": "/looks/her-5.png",
    "items": [
      {
        "productId": 15604705919220,
        "role": "JACKET",
        "hotspot": {
          "x": 56,
          "y": 50
        },
        "defaultSize": "M"
      },
      {
        "productId": 9480602910964,
        "role": "TOP",
        "hotspot": {
          "x": 42,
          "y": 42
        },
        "defaultSize": "S"
      },
      {
        "productId": 15470544945396,
        "role": "PANTS",
        "hotspot": {
          "x": 53,
          "y": 86
        },
        "defaultSize": "S"
      }
    ]
  }
];

export const LOOKS_BY_GENDER: Record<GenderCollection, CuratedLook[]> = {
  him: HIM_LOOKS,
  her: HER_LOOKS,
};
