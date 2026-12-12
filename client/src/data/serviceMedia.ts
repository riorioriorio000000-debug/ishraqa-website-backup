export const serviceMedia = {
  ac: {
    image: "/manus-storage/public/async-images/hcLQ0fhYLJi6yLFjuR9f5k/image-2.webp",
    alt: "وحدة تكييف منزلية مرتبة مع أدوات فحص وصيانة في جدة",
  },
  tank: {
    image: "/manus-storage/public/async-images/FErClw13MYa2W0icOmldii/image-1.webp",
    alt: "خزان مياه منزلي ومنطقة وصول مرتبة لخدمة تنظيف الخزانات في جدة",
  },
  cleaning: {
    image: "/manus-storage/public/async-images/hcLQ0fhYLJi6yLFjuR9f5k/image-1.webp",
    alt: "غرفة معيشة مرتبة بعد العناية بالأريكة ضمن خدمات الإشراقة في جدة",
  },
  floorCleaning: {
    image: "/manus-storage/public/async-images/hcLQ0fhYLJi6yLFjuR9f5k/image-1.webp",
    alt: "أريكة منزلية مرتبة ضمن خدمة تنظيف المفروشات في جدة",
  },
  plumbing: {
    image: "/manus-storage/public/async-images/hcLQ0fhYLJi6yLFjuR9f5k/image-2.webp",
    alt: "أدوات فحص وصيانة منزلية مرتبة لخدمات الإشراقة في جدة",
  },
  pestControl: {
    image: "/manus-storage/public/async-images/hcLQ0fhYLJi6yLFjuR9f5k/image-5.webp",
    alt: "معدات فحص ومكافحة آفات منزلية مرتبة لخدمة الإشراقة في جدة",
  },
} as const;

export function getLocalServiceMediaImage(serviceSlug: string) {
  if (serviceSlug === "ac-maintenance") return serviceMedia.ac.image;
  if (serviceSlug === "tank-cleaning" || serviceSlug === "insulation") return serviceMedia.tank.image;
  if (serviceSlug === "home-maintenance") return serviceMedia.plumbing.image;
  if (serviceSlug === "home-cleaning" || serviceSlug === "sofa-cleaning") return serviceMedia.cleaning.image;
  if (serviceSlug === "pest-control") return serviceMedia.pestControl.image;
  if (serviceSlug === "furniture-moving") return serviceMedia.floorCleaning.image;
  if (serviceSlug === "painting") return serviceMedia.plumbing.image;
  return undefined;
}

export function getLocalServiceMediaAlt(serviceSlug: string) {
  if (serviceSlug === "ac-maintenance") return serviceMedia.ac.alt;
  if (serviceSlug === "tank-cleaning" || serviceSlug === "insulation") return serviceMedia.tank.alt;
  if (serviceSlug === "home-maintenance" || serviceSlug === "painting") return serviceMedia.plumbing.alt;
  if (serviceSlug === "home-cleaning" || serviceSlug === "sofa-cleaning") return serviceMedia.cleaning.alt;
  if (serviceSlug === "pest-control") return serviceMedia.pestControl.alt;
  if (serviceSlug === "furniture-moving") return serviceMedia.floorCleaning.alt;
  return undefined;
}
