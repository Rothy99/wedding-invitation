import { backgroundConfig, type BackgroundConfig } from './backgroundConfig';
import { firstScreenConfig, type FirstScreenConfig } from './firstScreenConfig';
export { backgroundConfig, firstScreenConfig };
export type { BackgroundConfig, FirstScreenConfig };

export interface ScheduleItem {
  time: string;
  timeKhmer: string;
  titleKhmer: string;
  titleEn: string;
  descriptionKhmer: string;
  iconName: string;
}

export interface GalleryPhoto {
  url: string;
  captionKhmer: string;
  captionEn: string;
}

export interface WeddingConfig {
  couple: {
    groom: {
      nameKhmer: string;
      nameEn: string;
      titleKhmer: string;
      fatherKhmer: string;
      motherKhmer: string;
      phone: string;
      telegram: string;
      avatar: string;
    };
    bride: {
      nameKhmer: string;
      nameEn: string;
      titleKhmer: string;
      fatherKhmer: string;
      motherKhmer: string;
      phone: string;
      telegram: string;
      avatar: string;
    };
  };
  event: {
    titleKhmer: string;
    blessingQuoteKhmer: string;
    solarDateKhmer: string;
    lunarDateKhmer: string;
    dateEn: string;
    targetIsoDate: string; // Used for live countdown timer
    venueNameKhmer: string;
    venueNameEn: string;
    venueAddressKhmer: string;
    venueAddressEn: string;
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
  };
  schedules: {
    morning: ScheduleItem[];
    evening: ScheduleItem[];
  };
  gallery: GalleryPhoto[];
  khqr: {
    accountName: string;
    accountNumberUsd: string;
    accountNumberKhr: string;
    bankName: string;
    qrImage: string;
  };
  music: {
    title: string;
    artist: string;
    url: string;
  };
  background: BackgroundConfig;
  features?: {
    showRsvp?: boolean;
    showKhqr?: boolean;
    showWishes?: boolean;
  };
}

export const weddingData: WeddingConfig = {
  background: backgroundConfig,
  features: {
    showRsvp: false, // Set to false to hide ការឆ្លើយតបវត្តមាន section per user request
    showKhqr: true,
    showWishes: true,
  },
  couple: {
    groom: {
      nameKhmer: "ភឹម ចំរើន",
      nameEn: "Phoem Chomrern",
      titleKhmer: "កូនប្រុសនាម",
      fatherKhmer: "លោក ទូច រិទ្ធី",
      motherKhmer: "អ្នកស្រី កុយ សុធានី",
      phone: "010 957 272",
      telegram: "https://t.me/+85510957272",
      avatar: "/full_image/IMG_4863.JPG",
    },
    bride: {
      nameKhmer: "សុខ ពេជ្រសុម៉ាលី",
      nameEn: "Sok Pichsomaly",
      titleKhmer: "កូនស្រីនាម",
      fatherKhmer: "លោក សុខ សំឡូត",
      motherKhmer: "អ្នកស្រី មិន មុំ",
      phone: "096 761 7999",
      telegram: "https://t.me/+855967617999",
      avatar: "/full_image/IMG_4863.JPG",
    },
  },
  event: {
    titleKhmer: "សិរីសួស្តីអាពាហ៍ពិពាហ៍",
    blessingQuoteKhmer: "ស្នេហានិរន្តរ៍ ចំណងនិស្ស័យ",
    solarDateKhmer: "ថ្ងៃពុធ-ព្រហស្បតិ៍ ទី០៣-០៤ ខែមីនា ឆ្នាំ២០២៧",
    lunarDateKhmer: "ត្រូវនឹងថ្ងៃ ១០-១១ រោច ខែមាឃ ឆ្នាំមមី អដ្ឋស័ក ព.ស. ២៥៧០",
    dateEn: "Wednesday – Thursday, March 3 – 4, 2027",
    targetIsoDate: "2027-03-04T07:00:00+07:00",
    venueNameKhmer: "ក្រុងដូនកែវ ខេត្តតាកែវ",
    venueNameEn: "Doun Kaev City, Takeo Province",
    venueAddressKhmer: "ភូមិប្រហ៊ូត សង្កាត់រកាក្រៅ ក្រុងដូនកែវ ខេត្តតាកែវ",
    venueAddressEn: "Prahut Village, Roka Krau Sangkat, Doun Kaev City, Takeo Province",
    googleMapsUrl: "https://maps.app.goo.gl/NqE8794FN12SvyjF9",
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=10.984869,104.762964&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  schedules: {
    morning: [
      {
        time: "06:30 AM",
        timeKhmer: "០៦:៣០ ព្រឹក",
        titleKhmer: "ជួបជុំភ្ញៀវកិត្តិយស ពិសាអាហារពេលព្រឹក",
        titleEn: "Guest Gathering & Breakfast",
        descriptionKhmer: "ជួបជុំបងប្អូន ញាតិមិត្តជិតឆ្ងាយ និងភ្ញៀវកិត្តិយសដើម្បីរៀបចំក្បួនជំនូន",
        iconName: "coffee",
      },
      {
        time: "07:00 AM",
        timeKhmer: "០៧:០០ ព្រឹក",
        titleKhmer: "ពិធីហែជំនូនចូលគេហដ្ឋាន",
        titleEn: "Groom's Procession & Fruit Trays",
        descriptionKhmer: "ក្បួនហែជំនូនផ្លែឈើ និងគ្រឿងបណ្ណាការពីខាងកូនប្រុសឆ្ពោះទៅគេហដ្ឋានកូនស្រី",
        iconName: "gift",
      },
      {
        time: "08:15 AM",
        timeKhmer: "០៨:១៥ ព្រឹក",
        titleKhmer: "ពិធីពិសាស្លាកំណត់ត្រា និងសែនដូនតា",
        titleEn: "Ancestor Offering & Betel Nut Ritual",
        descriptionKhmer: "ពិធីសំពះដូនតា សុំពរជ័យពីបុព្វការីជន និងចែកស្លាកំណត់ត្រាមង្គល",
        iconName: "flame",
      },
      {
        time: "09:00 AM",
        timeKhmer: "០៩:០០ ព្រឹក",
        titleKhmer: "ពិធីកាត់សក់បង្កក់សិរី",
        titleEn: "Hair Cutting Ceremony",
        descriptionKhmer: "ពិធីកាត់សក់ សិតសក់ និងស្រោចទឹកអប់ផ្កាម្លិះ ដើម្បីជម្រះឧបទ្រពចង្រៃ និងទទួលពរជ័យ",
        iconName: "scissors",
      },
      {
        time: "10:30 AM",
        timeKhmer: "១០:៣០ ព្រឹក",
        titleKhmer: "ពិធីបង្វិលពពិល និងសំពះផ្ទឹម ចងដៃសិរីសួស្តី",
        titleEn: "Knot-Tying & Candle Passing Ceremony",
        descriptionKhmer: "ពិធីបង្វិលពពិល៧ជុំ សំពះផ្ទឹម និងចងខ្សែអំបោះក្រហមជូនពរជ័យសិរីសួស្តី",
        iconName: "heart",
      },
    ],
    evening: [
      {
        time: "05:00 PM",
        timeKhmer: "០៥:០០ ល្ងាច",
        titleKhmer: "ទទួលភ្ញៀវកិត្តិយស និងថតរូបអនុស្សាវរីយ៍",
        titleEn: "Reception & Photo Session",
        descriptionKhmer: "កូនកំលោះ កូនក្រមុំ និងមាតាបិតាទាំងសងខាង ទទួលស្វាគមន៍ភ្ញៀវកិត្តិយស",
        iconName: "camera",
      },
      {
        time: "06:30 PM",
        timeKhmer: "០៦:៣០ ល្ងាច",
        titleKhmer: "ពិធីកាត់នំមង្គលការ និងថ្លែងអំណរគុណ",
        titleEn: "Cake Cutting & Appreciation Speech",
        descriptionKhmer: "ពិធីកាត់នំមង្គលការ បង្ហាញសេចក្តីស្រឡាញ់ និងការថ្លែងអំណរគុណដល់ភ្ញៀវកិត្តិយស",
        iconName: "cake",
      },
      {
        time: "07:00 PM",
        timeKhmer: "០៧:០០ យប់",
        titleKhmer: "ពិធីពិសាភោជនាហារ និងរាំកម្សាន្ត",
        titleEn: "Wedding Banquet & Celebration Party",
        descriptionKhmer: "ពិសាភោជនាហារដ៏ឈ្ងុយឆ្ងាញ់ និងរាំកម្សាន្តតាមចង្វាក់ភ្លេងខ្មែរប្រពៃណី",
        iconName: "music",
      },
    ],
  },
  gallery: [
    {
      url: "/full_image/IMG_4863.JPG",
      captionKhmer: "ស្នេហានិរន្តរ៍ ចំណងនិស្ស័យ",
      captionEn: "Eternal Love & Destined Bond",
    },
    {
      url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
      captionKhmer: "ពេលវេលាដ៏មានតម្លៃបំផុត",
      captionEn: "The Most Precious Moments",
    },
    {
      url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      captionKhmer: "ក្ដីសុខ និងស្នាមញញឹមនៃគ្រួសារថ្មី",
      captionEn: "Happiness & Bright Beginnings",
    },
    {
      url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
      captionKhmer: "ដំណើរជីវិតរួមគ្នាដោយក្តីស្រឡាញ់",
      captionEn: "Walking Together Forever",
    },
    {
      url: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=900&q=80",
      captionKhmer: "សច្ចាប្រណិធាននៃក្តីស្រឡាញ់",
      captionEn: "Vows of Lifelong Devotion",
    },
    {
      url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
      captionKhmer: "ពរជ័យ និងសិរីមង្គលអាពាហ៍ពិពាហ៍",
      captionEn: "Blessings and Joy",
    },
  ],
  khqr: {
    accountName: "PHOEM CHOMRERN & SOK PICHSOMALY",
    accountNumberUsd: "001 234 567",
    accountNumberKhr: "001 234 568",
    bankName: "ABA Bank (KHQR)",
    qrImage: "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https%3A%2F%2Fpay.ababank.com%2Fwedding-chomrern-pichsomaly",
  },
  music: {
    title: "សន្យាស្មោះតែអូនម្នាក់",
    artist: "Khmer Wedding Love Song",
    url: "/wedding_music.mp3?v=2",
  },
};

// Helper function to convert Arabic digits to Khmer digits
export function toKhmerDigits(num: number | string): string {
  const khmerDigits = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];
  return num
    .toString()
    .split('')
    .map(ch => {
      const parsed = parseInt(ch, 10);
      return !isNaN(parsed) ? khmerDigits[parsed] : ch;
    })
    .join('');
}
