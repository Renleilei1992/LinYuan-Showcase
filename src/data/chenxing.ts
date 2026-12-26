export const chenxingPath = '/media/chenxing/concept/';

export interface Artwork {
  file: string;
  title: string;
  alt: string;
  wide?: boolean;
  portrait?: boolean;
  type?: string;
  width?: number;
  height?: number;
}

export const chenxing: Artwork[] = [
  { file: 'outer-reef.webp', title: '潮起外礁', alt: '越过灯塔和浪花拍打的礁群，远望沉星岛内湾与云下山脊', wide: true },
  { file: 'beacon.webp', title: '灯引归舟', alt: '岬角的灯火映亮塔顶，沿岸街巷绕过海湾，通向山麓' },
  { file: 'inner-harbor.webp', title: '内港泊帆', alt: '几艘帆船停在石崖围合的内港，岸边城门后是层层屋舍' },
  { file: 'sea-gate.webp', title: '海上望城', alt: '从海面越过长岬灯塔，望向城墙、群塔与霞光中的高峰' },
  { file: 'pine-overlook.webp', title: '松间望渡', alt: '从崖松之间俯瞰渡口帆船，石桥越过山涧，连向远处的殿阁' },
  { file: 'cliff-corridor.webp', title: '沿崖长廊', alt: '青瓦长廊沿着石壁折向海湾，对岸数道白瀑从城下垂落' },
  { file: 'cloud-bridge.webp', title: '云桥飞瀑', alt: '白石拱桥串起云海中的朱红殿宇，远处瀑布从高崖倾泻而下' },
];
