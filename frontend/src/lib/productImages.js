// Photos by product name, because the products table has no image column.
// A product that isn't listed here shows its emoji on its colour instead.
//
// Sources (free to use): Unsplash photos 1766848482243, 1649460681450,
// 1594409060643, 1517668808822, 1641962710751, 1578314675249, 1570968915860;
// tumbler from pd.w.org (CC0). In the page layouts: Unsplash 1521302080334,
// 1599837210403, 1497935586351, 1545665225.
import beans from '../assets/beans.webp';
import filters from '../assets/filters.webp';
import grinder from '../assets/grinder.webp';
import kettle from '../assets/kettle.webp';
import latte from '../assets/latte.webp';
import mocha from '../assets/mocha.webp';
import mugPair from '../assets/mug-pair.webp';
import tumbler from '../assets/tumbler.webp';

export const productImages = {
  'Stoneware Mug Pair': mugPair,
  'Burr Coffee Grinder': grinder,
  'Gooseneck Kettle': kettle,
  'Single-Origin Beans': beans,
  'Insulated Tumbler': tumbler,
  'Paper Filters': filters,
  'Caramel Mocha': mocha,
  'Vanilla Latte': latte,
};
