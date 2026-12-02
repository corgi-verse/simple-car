// Consumer total-cost-of-ownership calculator (pure).
// Mirrors the 'TCO' sheet of the workbook.

export function commonMap(tcoInputs, overrides = {}) {
  const m = {};
  for (const c of tcoInputs.common) m[c.id] = c.value;
  return { ...m, ...overrides };
}

export function loan(principal, apr, termMonths, holdMonths) {
  const i = apr / 12;
  const pmt = i === 0 ? principal / termMonths : (principal * i) / (1 - Math.pow(1 + i, -termMonths));
  const n = Math.min(holdMonths, termMonths);
  const balance = i === 0 ? principal - pmt * n : principal * Math.pow(1 + i, n) - (pmt * (Math.pow(1 + i, n) - 1)) / i;
  const interest = pmt * n - (principal - balance);
  return { pmt, balance, interest };
}

export function tcoFor(vehicle, price, C, includeCharger = true) {
  const years = C.years;
  const miles = C.miles_yr * years;
  const upfront = price * (1 + C.sales_tax) + C.fees;
  const down = upfront * C.down_share;
  const principal = upfront - down;
  const apr = vehicle.used ? C.apr_used : C.apr_new;
  const L = loan(principal, apr, C.term_months, years * 12);
  const depRate = 1 - Math.pow(vehicle.residual5, 1 / 5);
  const residual = price * Math.pow(1 - depRate, years);
  let energy;
  if (vehicle.kind === 'bev') {
    const kwh = (miles * vehicle.whMi) / 1000 / C.charge_eff;
    energy = kwh * ((1 - C.public_share) * C.elec_home + C.public_share * C.elec_public);
  } else {
    energy = (miles / vehicle.mpg) * C.gas;
  }
  const insurance = C.insurance_base * vehicle.insFactor * years;
  const maintenance = miles * vehicle.maintMi;
  const charger = vehicle.kind === 'bev' && includeCharger ? C.home_charger : 0;
  const depreciation = upfront - residual; // includes tax and fees, which are not recovered
  const total = depreciation + L.interest + energy + insurance + maintenance + charger;
  return {
    id: vehicle.id, label: vehicle.label, price, upfront, monthlyPayment: L.pmt,
    parts: { depreciation, interest: L.interest, energy, insurance, maintenance, charger },
    total, perMile: total / miles, perMonth: total / (years * 12),
  };
}

export function runTCO(tcoInputs, prices, overrides = {}, includeCharger = true) {
  const C = commonMap(tcoInputs, overrides);
  return tcoInputs.vehicles.map((v) => {
    const price = typeof v.price === 'number' ? v.price : prices[v.price];
    return { ...tcoFor(v, price, C, includeCharger), class: v.class, note: v.note };
  });
}
