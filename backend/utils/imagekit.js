import dotenv from "dotenv";
dotenv.config();

import ImageKit from "imagekit";

const imagekit = new ImageKit({
  imagekitId: process.env.IMAGEKIT_ID,
  apiKey: process.env.IMAGEKIT_PUBLIC_KEY,
  apiSecret: process.env.IMAGEKIT_PRIVATE_KEY,
});

export default imagekit;