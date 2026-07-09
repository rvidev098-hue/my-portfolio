import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  env: {
    API_HOST: "https://prod.imkloud.com/api",
    apiKey: "FoyMrwd4tw48LqDnLoKdMYSFHbi5x7",
    orgId: "2kX45gCaXtvmdeFD9",
    userId: "Nnx6NNj7roxDGzSie",
    type: "apiKey",

    // dev For Testing
    //  API_HOST: "https://app.dev.imkloud.com/api",
    //  apiKey: "FqHC4gfJAtCaZqHpGmKAtNgicX3Q8b",
    //  orgId: "mfHKqbyMfreMtHSPr",
    //  userId: "sj66xYNSQ7a8cQKsT",
    // type: "apiKey",



    Title:'JH Woodworks',
    Description:'JH Woodworks is a family business dedicated to building the high quality products and bringing a smile to the faces of your family',
    Image:'./images/jhwoodworks.png',
    keywords:'Woodworks, Furniture, Handmade, Custom Furniture, Home Decor, Carpentry, Woodcraft, Rustic Furniture, Wooden Furniture, Artisan Furniture',
    URL:'https://jhwoodworks.com/'


  },
};

export default nextConfig;
