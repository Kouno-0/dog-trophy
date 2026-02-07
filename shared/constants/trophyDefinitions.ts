import { TrophyDefinition } from '@/shared/types/trophy';

export const TROPHY_DEFINITIONS: TrophyDefinition[] = [
  // --- 目撃回数マイルストーン ---
  { id: 'total-1',   nameJa: 'はじめの一歩',            descriptionJa: 'はじめて犬を目撃した',    icon: 'paw',    category: 'total', condition: { type: 'totalSightings', count: 1 } },
  { id: 'total-5',   nameJa: 'おさんぽウォッチャー',     descriptionJa: '犬を5回目撃した',        icon: 'paw',    category: 'total', condition: { type: 'totalSightings', count: 5 } },
  { id: 'total-10',  nameJa: '犬好きルーキー',           descriptionJa: '犬を10回目撃した',       icon: 'paw',    category: 'total', condition: { type: 'totalSightings', count: 10 } },
  { id: 'total-25',  nameJa: 'わんわんハンター',         descriptionJa: '犬を25回目撃した',       icon: 'paw',    category: 'total', condition: { type: 'totalSightings', count: 25 } },
  { id: 'total-50',  nameJa: '犬マスター',              descriptionJa: '犬を50回目撃した',       icon: 'trophy', category: 'total', condition: { type: 'totalSightings', count: 50 } },
  { id: 'total-100', nameJa: '伝説のドッグウォッチャー', descriptionJa: '犬を100回目撃した',      icon: 'trophy', category: 'total', condition: { type: 'totalSightings', count: 100 } },
  { id: 'total-500', nameJa: '犬神',                    descriptionJa: '犬を500回目撃した',      icon: 'star',   category: 'total', condition: { type: 'totalSightings', count: 500 } },

  // --- 犬種数マイルストーン ---
  { id: 'unique-1',  nameJa: '出会い',                  descriptionJa: 'はじめての犬種に出会った', icon: 'book',  category: 'unique', condition: { type: 'uniqueBreeds', count: 1 } },
  { id: 'unique-5',  nameJa: '犬種コレクター',           descriptionJa: '5犬種を発見した',        icon: 'book',  category: 'unique', condition: { type: 'uniqueBreeds', count: 5 } },
  { id: 'unique-10', nameJa: 'ずかんの達人',             descriptionJa: '10犬種を発見した',       icon: 'book',  category: 'unique', condition: { type: 'uniqueBreeds', count: 10 } },
  { id: 'unique-20', nameJa: '犬種博士',                descriptionJa: '20犬種を発見した',       icon: 'book',  category: 'unique', condition: { type: 'uniqueBreeds', count: 20 } },
  { id: 'unique-30', nameJa: 'マスターブリーダー',       descriptionJa: '30犬種を発見した',       icon: 'book',  category: 'unique', condition: { type: 'uniqueBreeds', count: 30 } },
  { id: 'unique-50', nameJa: '全犬種コンプリート',       descriptionJa: '全50犬種を発見した！',    icon: 'crown', category: 'unique', condition: { type: 'uniqueBreeds', count: 50 } },

  // --- グループ制覇 ---
  { id: 'group-1',  nameJa: '牧羊犬マスター',           descriptionJa: '牧羊犬・牧畜犬グループを制覇',           icon: 'shield', category: 'group', condition: { type: 'groupComplete', groupNumber: 1 } },
  { id: 'group-2',  nameJa: 'ピンシャーマスター',        descriptionJa: 'ピンシャー・シュナウザー系グループを制覇', icon: 'shield', category: 'group', condition: { type: 'groupComplete', groupNumber: 2 } },
  { id: 'group-3',  nameJa: 'テリアマスター',            descriptionJa: 'テリアグループを制覇',                   icon: 'shield', category: 'group', condition: { type: 'groupComplete', groupNumber: 3 } },
  { id: 'group-4',  nameJa: 'ダックスフンドマスター',     descriptionJa: 'ダックスフンドグループを制覇',            icon: 'shield', category: 'group', condition: { type: 'groupComplete', groupNumber: 4 } },
  { id: 'group-5',  nameJa: 'スピッツマスター',          descriptionJa: 'スピッツ・原始犬グループを制覇',          icon: 'shield', category: 'group', condition: { type: 'groupComplete', groupNumber: 5 } },
  { id: 'group-6',  nameJa: 'ハウンドマスター',          descriptionJa: 'セント・ハウンドグループを制覇',          icon: 'shield', category: 'group', condition: { type: 'groupComplete', groupNumber: 6 } },
  { id: 'group-7',  nameJa: 'ポインターマスター',        descriptionJa: 'ポインター・セターグループを制覇',        icon: 'shield', category: 'group', condition: { type: 'groupComplete', groupNumber: 7 } },
  { id: 'group-8',  nameJa: 'レトリーバーマスター',      descriptionJa: 'レトリーバー・水猟犬グループを制覇',      icon: 'shield', category: 'group', condition: { type: 'groupComplete', groupNumber: 8 } },
  { id: 'group-9',  nameJa: '愛玩犬マスター',            descriptionJa: '愛玩犬グループを制覇',                   icon: 'shield', category: 'group', condition: { type: 'groupComplete', groupNumber: 9 } },
  { id: 'group-10', nameJa: 'サイトハウンドマスター',     descriptionJa: 'サイトハウンドグループを制覇',            icon: 'shield', category: 'group', condition: { type: 'groupComplete', groupNumber: 10 } },

  // --- 連続記録 ---
  { id: 'streak-3',  nameJa: '3日連続',                 descriptionJa: '3日連続で犬を目撃した',  icon: 'flame', category: 'streak', condition: { type: 'streak', days: 3 } },
  { id: 'streak-7',  nameJa: '1週間チャレンジ',          descriptionJa: '7日連続で犬を目撃した',  icon: 'flame', category: 'streak', condition: { type: 'streak', days: 7 } },
  { id: 'streak-14', nameJa: '2週間の情熱',              descriptionJa: '14日連続で犬を目撃した', icon: 'flame', category: 'streak', condition: { type: 'streak', days: 14 } },
  { id: 'streak-30', nameJa: 'わんわん月間',             descriptionJa: '30日連続で犬を目撃した', icon: 'flame', category: 'streak', condition: { type: 'streak', days: 30 } },
];
