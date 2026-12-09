// Generated asset images
import heroInteriorImg from '../assets/images/print_center_hero_1788375262943.jpg';
import giftsAwardsImg from '../assets/images/gifts_and_trophies_1788375278744.jpg';
import digitalLaserImg from '../assets/images/digital_laser_printing_1788375291672.jpg';
import bannersStickersImg from '../assets/images/banners_and_stickers_1788375305929.jpg';

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  title: string;
  category: 'printing' | 'gifts' | 'banners' | 'laser' | 'student';
  categoryLabel: string;
  src: string;
  thumbnail: string;
  description: string;
  duration?: string; // For videos
  badge?: string;
  relatedServiceId?: string;
}

export const MEDIA_ASSETS = {
  hero: heroInteriorImg,
  giftsAndTrophies: giftsAwardsImg,
  digitalLaser: digitalLaserImg,
  bannersAndStickers: bannersStickersImg
};

export const GALLERY_ITEMS: MediaItem[] = [
  // 1. Featured Videos
  {
    id: 'vid-digital-press',
    type: 'video',
    title: 'مكائن الطباعة الرقمية والإنتاج السريع',
    category: 'printing',
    categoryLabel: 'طباعة رقمية ليزر',
    src: 'https://videos.pexels.com/video-files/29906414/12837349_2560_1440_24fps.mp4',
    thumbnail: digitalLaserImg,
    description: 'مقطع توضيحي من مصدر خارجي لعمليات تجهيز المواد؛ لا يوثق معدات أو إنتاج فرع الاماسي.',
    duration: '0:43',
    badge: 'مثال توضيحي',
    relatedServiceId: 'research-reports'
  },
  {
    id: 'vid-laser-acrylic',
    type: 'video',
    title: 'قص وحفر الليزر على الأكريليك والخشب',
    category: 'laser',
    categoryLabel: 'قص وحفر ليزر',
    src: 'https://videos.pexels.com/video-files/34240702/14511077_1920_1080_30fps.mp4',
    thumbnail: giftsAwardsImg,
    description: 'تفصيل وقص دقيق للدروع التذكارية، لوحات المكاتب، استاندات الأكريليك، وتوزيعات المناسبات بالليزر.',
    duration: '0:17',
    badge: 'مثال توضيحي',
    relatedServiceId: 'acrylic-laser-cut'
  },
  {
    id: 'vid-craft-sublimation',
    type: 'video',
    title: 'طباعة البوسترات والبنرات كبيرة الحجم',
    category: 'printing',
    categoryLabel: 'طباعة كبيرة الحجم',
    src: 'https://videos.pexels.com/video-files/36602523/15518920_1920_1080_59fps.mp4',
    thumbnail: bannersStickersImg,
    description: 'طباعة رقمية عريضة للبوسترات والبنرات واللوحات الإعلانية بألوان زاهية ودقة عالية على خامات متعددة.',
    duration: '0:10',
    badge: 'مثال توضيحي',
    relatedServiceId: 'rollup-banners'
  },

  // 2. High-res Photo Gallery
  {
    id: 'img-store-interior',
    type: 'image',
    title: 'تصور توضيحي لمساحة خدمات الطباعة',
    category: 'printing',
    categoryLabel: 'فرع المكتبة',
    src: heroInteriorImg,
    thumbnail: heroInteriorImg,
    description: 'صورة توضيحية ولا تمثل صورة موثقة للفرع الفعلي. تُراجع بيانات العنوان ضمن صفحة الاتصال.',
    badge: 'صورة توضيحية'
  },
  {
    id: 'img-digital-print-quality',
    type: 'image',
    title: 'طباعة وتجليد البحوث والمشاريع المدرسية والجامعية',
    category: 'student',
    categoryLabel: 'خدمات طلابية',
    src: digitalLaserImg,
    thumbnail: digitalLaserImg,
    description: 'أوراق فاخرة 80-300 جم، تجليد سلك معدني وحلزوني، وتغليف حراري واقٍ للشهادات والمستندات.',
    badge: 'ابتداءً من 20 فلس',
    relatedServiceId: 'research-reports'
  },
  {
    id: 'img-custom-trophies',
    type: 'image',
    title: 'دروع تكريم كريستال وخشب مع باجات وأكواب مطبوعة',
    category: 'gifts',
    categoryLabel: 'هدايا وتكريم',
    src: giftsAwardsImg,
    thumbnail: giftsAwardsImg,
    description: 'تشكيلة راقية من دروع الشكر والتقدير للمدارس والجهات الحكومية والشركات مع علب مخملية فاخرة.',
    badge: 'دروع ملكية',
    relatedServiceId: 'trophies-shields-badges'
  },
  {
    id: 'img-banner-production',
    type: 'image',
    title: 'طباعة رول أب واستاندات إعلانية واستكرات لاصقة',
    category: 'banners',
    categoryLabel: 'دعاية وإعلان',
    src: bannersStickersImg,
    thumbnail: bannersStickersImg,
    description: 'طباعة خامات قماش أصلية وقواعد ألومنيوم متينة للرول أب وبوسترات واستكرات فينيل ضد الماء والحرارة.',
    badge: 'مثال توضيحي',
    relatedServiceId: 'rollup-banners'
  }
];
