/* Shared browser-demo catalogue data. Admin edits are immediately reflected in user pages. */
window.SkinelleData = (() => {
  const INGREDIENTS_KEY = 'skinelle_ingredients';
  const PRODUCTS_KEY = 'skinelle_matcher_products';
  const defaultIngredients = [
    {name:'Ceramides (NP, AP, EOP)',category:'Barrier & Hydration',function:'Skin-identical lipids that help support the skin barrier and reduce moisture loss.',suitable:'Dry, combination, or compromised-feeling skin.',tip:'Often included in moisturisers; use as directed and pair with a consistent moisturising routine.'},
    {name:'Niacinamide (Vitamin B3)',category:'Pore & Tone Balance',function:'May help regulate sebum, improve the appearance of pores and support a more even-looking skin tone.',suitable:'Combination, oily, or uneven-looking skin.',tip:'Start with a well-tolerated formula. A higher percentage is not automatically better.'},
    {name:'Centella Asiatica (Cica)',category:'Soothing & Calming',function:'Commonly used in skincare formulated to soothe and support comfortable-feeling skin.',suitable:'Sensitive-feeling, reactive, or blemish-prone skin.',tip:'Look for it in soothing serums and moisturisers; check the complete formula.'},
    {name:'Panthenol & Hyaluronic Acid',category:'Deep Hydration',function:'Humectant ingredients that help attract and retain water in the outer layers of the skin.',suitable:'Dehydrated skin across many skin types.',tip:'Apply according to product directions and follow with moisturiser if needed.'}
  ];
  const defaultProducts = [
    {name:'Glad2Glow Blueberry 5X Ceramide Moisturizer',category:'Moisturizer',skinTypes:['combination','dry'],goal:'barrier',actives:'5X Ceramides, Blueberry Extract',reason:'Lightweight hydration that supports daily barrier comfort.'},
    {name:'CeraVe Moisturising Cream',category:'Barrier Cream',skinTypes:['dry','sensitive'],goal:'barrier',actives:'Ceramides NP/AP/EOP, Hyaluronic Acid',reason:'Rich moisture support for dry or sensitive-feeling skin.'},
    {name:'CeraVe SA Smoothing Cleanser',category:'Cleanser',skinTypes:['oily','combination'],goal:'pores',actives:'Salicylic Acid, Ceramides',reason:'Helps clear clogged pores while maintaining moisture.'},
    {name:'COSRX The Niacinamide 15 Serum',category:'Serum',skinTypes:['combination','oily'],goal:'brightening',actives:'15% Niacinamide, Zinc PCA',reason:'Designed to target uneven tone and the appearance of blemish marks.'}
  ];
  const read = (key, fallback) => { try { const v=JSON.parse(localStorage.getItem(key)); return Array.isArray(v)?v:fallback; } catch { return fallback; } };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  function ingredients(){ if(localStorage.getItem(INGREDIENTS_KEY)===null) write(INGREDIENTS_KEY,defaultIngredients); return read(INGREDIENTS_KEY,defaultIngredients); }
  function products(){
    if(localStorage.getItem('skinelle_catalog_migrated_v2')!=='true'){
      const old=read(PRODUCTS_KEY,[]); const merged=[...defaultProducts];
      old.forEach(item=>{if(item && item.name && !merged.some(x=>x.name.toLowerCase()===String(item.name).toLowerCase())) merged.push(item)});
      write(PRODUCTS_KEY,merged); localStorage.setItem('skinelle_catalog_migrated_v2','true');
    }
    if(localStorage.getItem(PRODUCTS_KEY)===null) write(PRODUCTS_KEY,defaultProducts);
    return read(PRODUCTS_KEY,defaultProducts);
  }
  return {ingredients,products,saveIngredients:v=>write(INGREDIENTS_KEY,v),saveProducts:v=>write(PRODUCTS_KEY,v),read,write};
})();
