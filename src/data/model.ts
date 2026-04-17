export type AnnualRow = {
  year: number;
  capex: number;
  ebitda: number;
  fcf: number;
  abatement_Mt: number;
  saf_revenue: number;
  ets_avoided: number;
  cbam_avoided: number;
  energy_savings: number;
  digital_savings: number;
  co2_eor_revenue: number;
};

export const MODEL = {
  headline: {
    npv_M: 2038,
    irr_pct: 37.7,
    payback_years: 7.8,
    full_ramp_abatement_Mt: 1.3,
    abatement_share_pct: 93,
    cumulative_abate_Mt: 8.5,
  },
  annual: [
    { year: 2026, capex: 55.0, ebitda: 0.0, fcf: -55.0, abatement_Mt: 0.0, saf_revenue: 0.0, ets_avoided: 0.0, cbam_avoided: 0.0, energy_savings: 0.0, digital_savings: 0.0, co2_eor_revenue: 0.0 },
    { year: 2027, capex: 125.5, ebitda: 10.7, fcf: -114.8, abatement_Mt: 0.04, saf_revenue: 0.0, ets_avoided: 0.3, cbam_avoided: 0.8, energy_savings: 0.0, digital_savings: 5.6, co2_eor_revenue: 0.0 },
    { year: 2028, capex: 148.0, ebitda: 36.5, fcf: -111.5, abatement_Mt: 0.12, saf_revenue: 15.4, ets_avoided: 1.3, cbam_avoided: 2.7, energy_savings: 0.0, digital_savings: 11.2, co2_eor_revenue: 0.0 },
    { year: 2029, capex: 101.0, ebitda: 60.0, fcf: -41.0, abatement_Mt: 0.3, saf_revenue: 33.9, ets_avoided: 4.8, cbam_avoided: 6.9, energy_savings: 2.7, digital_savings: 14.0, co2_eor_revenue: 0.5 },
    { year: 2030, capex: 65.5, ebitda: 82.1, fcf: 16.6, abatement_Mt: 0.61, saf_revenue: 52.4, ets_avoided: 13.4, cbam_avoided: 15.3, energy_savings: 8.2, digital_savings: 14.0, co2_eor_revenue: 1.7 },
    { year: 2031, capex: 5.0, ebitda: 100.9, fcf: 95.9, abatement_Mt: 0.98, saf_revenue: 61.6, ets_avoided: 27.4, cbam_avoided: 26.4, energy_savings: 13.2, digital_savings: 14.0, co2_eor_revenue: 3.4 },
    { year: 2032, capex: 0.0, ebitda: 114.7, fcf: 114.7, abatement_Mt: 1.275, saf_revenue: 61.6, ets_avoided: 43.3, cbam_avoided: 33.2, energy_savings: 18.4, digital_savings: 14.0, co2_eor_revenue: 4.8 },
    { year: 2033, capex: 0.0, ebitda: 119.6, fcf: 119.6, abatement_Mt: 1.3, saf_revenue: 61.6, ets_avoided: 49.4, cbam_avoided: 34.8, energy_savings: 20.4, digital_savings: 14.0, co2_eor_revenue: 4.8 },
    { year: 2034, capex: 0.0, ebitda: 125.5, fcf: 125.5, abatement_Mt: 1.3, saf_revenue: 61.6, ets_avoided: 54.6, cbam_avoided: 35.9, energy_savings: 22.0, digital_savings: 14.0, co2_eor_revenue: 4.8 },
    { year: 2035, capex: 0.0, ebitda: 130.0, fcf: 130.0, abatement_Mt: 1.3, saf_revenue: 61.6, ets_avoided: 58.5, cbam_avoided: 36.9, energy_savings: 22.0, digital_savings: 14.0, co2_eor_revenue: 4.8 },
    { year: 2036, capex: 0.0, ebitda: 135.6, fcf: 135.6, abatement_Mt: 1.3, saf_revenue: 61.6, ets_avoided: 62.4, cbam_avoided: 37.9, energy_savings: 22.0, digital_savings: 14.0, co2_eor_revenue: 4.8 },
  ] as AnnualRow[],
};

export const BRAND_COLORS = {
  accent: "#d4ff3a",
  accent2: "#ff6b35",
  teal: "#3ad4c6",
  sand: "#c9b48a",
  ink: "#f2efe8",
  dim: "#9ba197",
  bg: "#0a0e0c",
  bgSoft: "#121815",
  line: "rgba(242,239,232,0.12)",
};
