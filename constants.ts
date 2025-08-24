
import { Person } from './types';

export const PEOPLE_DATA: Person[] = [
  {
    name: "Aldo Adhe Lestiyant",
    born: "1997-10-26",
    role: "Saya",
    avatar: "https://i.ibb.co/WNdWSh8M/p-aldo.jpg",
    story: "Aldo adalah anak pertama yang penuh semangat. Suka teknologi dan selalu menjaga kehangatan keluarga kecilnya."
  },
  {
    name: "Nanda Putri Lestiyant",
    born: "2000-01-02",
    role: "Adik",
    avatar: "https://picsum.photos/seed/nanda/200",
    story: "Nanda adalah adik perempuan yang lembut hati, penuh perhatian, dan selalu membawa keceriaan di rumah."
  },
  {
    name: "Irwana Jumiati",
    born: "1979-06-08",
    role: "Bunda",
    avatar: "https://picsum.photos/seed/bunda/200",
    story: "Bunda Irwana adalah ibu yang penyayang, tabah, dan selalu menjadi sumber semangat untuk anak-anaknya."
  },
  {
    name: "Yuli Istiantoro",
    born: "1975-07-19",
    role: "Ayah",
    avatar: "https://picsum.photos/seed/ayah/200",
    story: "Ayah Yuli adalah sosok bijaksana, pekerja keras, dan teladan bagi keluarga kecil ini."
  }
];

export const GALLERY_IMAGES = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  src: `https://picsum.photos/seed/fam${i + 1}/600/400`,
  caption: [
    "Momen santai", "Liburan keluarga", "Tertawa bersama", "Kebersamaan hangat", "Hari yang spesial",
    "Kenangan manis", "Senja di pantai", "Makan malam", "Jalan-jalan sore", "Perayaan kecil"
  ][i % 10]
}));
