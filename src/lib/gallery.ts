import type { StaticImageData } from "next/image";

import banyaSiviPlochki from "@/assets/gallery/remont-banya-sivi-plochki.jpg";
import banyaBoyler from "@/assets/gallery/remont-banya-boyler.jpg";
import banyaToaletna from "@/assets/gallery/remont-banya-toaletna.jpg";
import banyaDekorativni from "@/assets/gallery/remont-banya-dekorativni-plochki.jpg";
import banyaSiviValni from "@/assets/gallery/remont-banya-sivi-valni-plochki.jpg";
import banyaBoylerAtlantic from "@/assets/gallery/remont-banya-boyler-atlantic.jpg";
import banyaToaletnaRibena from "@/assets/gallery/remont-banya-toaletna-ribena-kost.jpg";
import banyaDekorativniDush from "@/assets/gallery/remont-banya-dekorativni-plochki-dush.jpg";
import banyaZeleni from "@/assets/gallery/remont-banya-zeleni-plochki.jpg";
import banyaZelenaToaletna from "@/assets/gallery/remont-banya-zelena-toaletna.jpg";
import banyaBejoviMivka from "@/assets/gallery/remont-banya-bejovi-plochki-mivka.jpg";
import banyaBejoviToaletna from "@/assets/gallery/remont-banya-bejovi-plochki-toaletna.jpg";
import banyaBejoviDush from "@/assets/gallery/remont-banya-bejovi-plochki-dush.jpg";
import tavanPlafon from "@/assets/gallery/tavan-plafon-sinya-mazilka.jpg";
import tavanLedSin from "@/assets/gallery/tavan-led-osvetlenie-sin.jpg";
import tavanLuni from "@/assets/gallery/okachen-tavan-led-luni.jpg";
import nastilkaKoridor from "@/assets/gallery/nastilka-koridor.jpg";
import mazilkaBarPlot from "@/assets/gallery/dekorativna-mazilka-bar-plot.jpg";
import chervenaStaya from "@/assets/gallery/boyadisvane-chervena-staya.jpg";
import mazilkaStalbishte from "@/assets/gallery/dekorativna-mazilka-stalbishte.jpg";
import zelenaStena from "@/assets/gallery/boyadisvane-zelena-stena.jpg";
import koridor from "@/assets/gallery/boyadisvane-koridor.jpg";
import holLedTavan from "@/assets/gallery/remont-hol-led-tavan.jpg";
import siviStaya from "@/assets/gallery/boyadisana-staya-siv-ton.jpg";
import stayaVProces from "@/assets/gallery/remont-staya-v-proces.jpg";
import mazilkaSinTon from "@/assets/gallery/dekorativna-mazilka-sin-ton.jpg";
import maistorKoridor from "@/assets/gallery/maistor-koridor.jpg";
import maistorProverka from "@/assets/gallery/maistor-proverka-stena.jpg";
import mazilkaVProces from "@/assets/gallery/dekorativna-mazilka-v-proces.jpg";
import mazilkaBejova from "@/assets/gallery/dekorativna-mazilka-bejova.jpg";
import mazilkaTamna from "@/assets/gallery/dekorativna-mazilka-tamna.jpg";
import zhaltaStaya from "@/assets/gallery/boyadisvane-zhalta-staya.jpg";
import tabloMontirano from "@/assets/gallery/el-tablo-montirano.jpg";
import tabloRamka from "@/assets/gallery/el-tablo-darvena-ramka.jpg";
import tabloSinya from "@/assets/gallery/el-tablo-sinya-stena.jpg";
import tabloOkabelyavane from "@/assets/gallery/el-tablo-okabelyavane.jpg";
import tabloMontazh from "@/assets/gallery/el-tablo-montazh.jpg";
import tabloPrekasvachi from "@/assets/gallery/el-tablo-prekasvachi.jpg";
import vikTrabi from "@/assets/gallery/vik-instalaciya-trabi.jpg";
import vikKanali from "@/assets/gallery/vik-kanali-v-stena.jpg";

export type GalleryCategory = "bani" | "steni" | "tavani" | "elektro" | "vik";

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: "steni", label: "Стени, боя и настилки" },
  { id: "bani", label: "Бани" },
  { id: "tavani", label: "Тавани и осветление" },
  { id: "elektro", label: "Електроинсталации" },
  { id: "vik", label: "ВиК и подготовка" },
];

export type GalleryImage = {
  id: string;
  src: StaticImageData;
  alt: string;
  category: GalleryCategory;
};

export const galleryImages: GalleryImage[] = [
  { id: "remont-hol-led-tavan", src: holLedTavan, category: "tavani", alt: "Обновен хол с декоративна мазилка и окачен таван с LED осветление" },
  { id: "remont-banya-dekorativni-plochki", src: banyaDekorativni, category: "bani", alt: "Ремонтирана баня с декоративни плочки с орнаменти, черен душ комплект и вградени луни" },
  { id: "remont-banya-dekorativni-plochki-dush", src: banyaDekorativniDush, category: "bani", alt: "Душ кабина с черен душ комплект и декоративни плочки с геометрични орнаменти" },
  { id: "remont-banya-sivi-valni-plochki", src: banyaSiviValni, category: "bani", alt: "Баня със сиви вълнисти плочки, мивка с шкаф и душ система" },
  { id: "remont-banya-toaletna-ribena-kost", src: banyaToaletnaRibena, category: "bani", alt: "Тясна тоалетна със структурни плочки рибена кост, окачена тоалетна и огледален шкаф" },
  { id: "remont-banya-zeleni-plochki", src: banyaZeleni, category: "bani", alt: "Баня със зелени и бели плочки, душ система, мивка и огледален шкаф" },
  { id: "remont-banya-zelena-toaletna", src: banyaZelenaToaletna, category: "bani", alt: "Баня със зелени плочки, тоалетна и бяла вана" },
  { id: "remont-banya-bejovi-plochki-dush", src: banyaBejoviDush, category: "bani", alt: "Баня с бежови плочки, мивка с шкаф, огледален шкаф и душ система" },
  { id: "remont-banya-bejovi-plochki-toaletna", src: banyaBejoviToaletna, category: "bani", alt: "Баня с бежови плочки, тоалетна, мивка с шкаф и прозорец" },
  { id: "remont-banya-bejovi-plochki-mivka", src: banyaBejoviMivka, category: "bani", alt: "Баня с бежови плочки, мивка с шкаф и вградени смесители" },
  { id: "remont-banya-boyler-atlantic", src: banyaBoylerAtlantic, category: "bani", alt: "Монтиран бойлер върху стена с плочки с мраморен ефект" },
  { id: "maistor-koridor", src: maistorKoridor, category: "steni", alt: "Майстор работи по стена в коридор, стъпил на работно скеле" },
  { id: "dekorativna-mazilka-tamna", src: mazilkaTamna, category: "steni", alt: "Стена с тъмна декоративна мазилка с ефект на камък" },
  { id: "remont-banya-sivi-plochki", src: banyaSiviPlochki, category: "bani", alt: "Баня със сиви плочки на ивици, мивка с шкаф и душ" },
  { id: "okachen-tavan-led-luni", src: tavanLuni, category: "tavani", alt: "Окачен таван от гипсокартон с вградени луни и LED лента, сива декоративна мазилка" },
  { id: "boyadisvane-zelena-stena", src: zelenaStena, category: "steni", alt: "Акцентна стена в тъмнозелено и паркет в обновена стая" },
  { id: "vik-instalaciya-trabi", src: vikTrabi, category: "vik", alt: "Нова ВиК инсталация – тръби, положени по стените преди облицовка" },
  { id: "dekorativna-mazilka-stalbishte", src: mazilkaStalbishte, category: "steni", alt: "Стълбищна площадка със сини стени с декоративна мазилка" },
  { id: "remont-banya-boyler", src: banyaBoyler, category: "bani", alt: "Баня с плочки с мраморен ефект и монтиран бойлер" },
  { id: "boyadisvane-zhalta-staya", src: zhaltaStaya, category: "steni", alt: "Майстор боядисва стая в жълт цвят" },
  { id: "el-tablo-okabelyavane", src: tabloOkabelyavane, category: "elektro", alt: "Окабеляване на разпределително табло с автоматични прекъсвачи" },
  { id: "boyadisana-staya-siv-ton", src: siviStaya, category: "steni", alt: "Боядисана стая в сив тон с паркет и прозорец" },
  { id: "dekorativna-mazilka-bejova", src: mazilkaBejova, category: "steni", alt: "Бежова декоративна мазилка и синя акцентна стена по време на ремонт" },
  { id: "remont-banya-toaletna", src: banyaToaletna, category: "bani", alt: "Тясна баня със структурни плочки, окачена тоалетна и огледален шкаф" },
  { id: "boyadisvane-chervena-staya", src: chervenaStaya, category: "steni", alt: "Стая с декоративна мазилка в червен тон и нова врата" },
  { id: "nastilka-koridor", src: nastilkaKoridor, category: "steni", alt: "Коридор с нова подова настилка тип терацо" },
  { id: "el-tablo-montirano", src: tabloMontirano, category: "elektro", alt: "Вградено разпределително табло в стена с декоративна мазилка" },
  { id: "boyadisvane-koridor", src: koridor, category: "steni", alt: "Коридор в теракотен цвят с таванен плафон по време на ремонт" },
  { id: "vik-kanali-v-stena", src: vikKanali, category: "vik", alt: "Изкъртени канали в стена за полагане на ВиК тръби" },
  { id: "tavan-led-osvetlenie-sin", src: tavanLedSin, category: "tavani", alt: "Окачен таван със синьо LED осветление по периметъра" },
  { id: "maistor-proverka-stena", src: maistorProverka, category: "steni", alt: "Майстор проверява равността на шпакловката със странично осветление" },
  { id: "el-tablo-montazh", src: tabloMontazh, category: "elektro", alt: "Монтаж на табло с автоматични предпазители" },
  { id: "dekorativna-mazilka-bar-plot", src: mazilkaBarPlot, category: "steni", alt: "Заоблен бар плот, облицован със сива декоративна мазилка" },
  { id: "tavan-plafon-sinya-mazilka", src: tavanPlafon, category: "tavani", alt: "Стая със синя декоративна мазилка и окачен таван с плафон" },
  { id: "el-tablo-sinya-stena", src: tabloSinya, category: "elektro", alt: "Ново разпределително табло, монтирано на синя стена" },
  { id: "dekorativna-mazilka-v-proces", src: mazilkaVProces, category: "steni", alt: "Стая с бежова декоративна мазилка по време на ремонт" },
  { id: "remont-staya-v-proces", src: stayaVProces, category: "steni", alt: "Стая в процес на ремонт със синя декоративна мазилка и материали на пода" },
  { id: "el-tablo-darvena-ramka", src: tabloRamka, category: "elektro", alt: "Разпределително табло, вградено в дървена рамка" },
  { id: "dekorativna-mazilka-sin-ton", src: mazilkaSinTon, category: "steni", alt: "Помещение със синя декоративна мазилка и бял окачен таван" },
  { id: "el-tablo-prekasvachi", src: tabloPrekasvachi, category: "elektro", alt: "Монтаж на прекъсвачи в електрическо табло" },
];

const byId = new Map(galleryImages.map((image, index) => [image.id, { image, index }]));

export function getImage(id: string): GalleryImage {
  const entry = byId.get(id);
  if (!entry) throw new Error(`Unknown gallery image: ${id}`);
  return entry.image;
}

export function getImageIndex(id: string): number {
  return byId.get(id)?.index ?? 0;
}
