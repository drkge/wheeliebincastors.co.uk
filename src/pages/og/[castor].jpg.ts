// /og/<castor>.jpg: the link-preview image for each castor page.
import type { APIRoute, GetStaticPaths } from "astro";
import { CASTORS, type Castor } from "@/data/castors";
import { productShareImage } from "@/lib/share-image";

export const getStaticPaths = (() =>
  CASTORS.filter((castor) => castor.image).map((castor) => ({
    params: { castor: castor.id },
    props: { castor },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { castor } = props as { castor: Castor };
  return new Response(new Uint8Array(await productShareImage(castor.image!)), {
    headers: { "Content-Type": "image/jpeg" },
  });
};
