export type Airport = { city: string; code: string };

const DEL: Airport = { city: 'New Delhi', code: 'DEL' };
const BOM: Airport = { city: 'Mumbai', code: 'BOM' };

export const routes: { from: Airport; to: Airport }[] = [
  { from: DEL, to: BOM },
  // The form opens with DEL -> BOM already chosen, so the reverse proves the dropdowns work.
  { from: BOM, to: DEL },
];
