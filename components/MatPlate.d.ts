import React from "react";

export interface MatPlateProps {
  /** Material tone — selects the palette gradient + hatch. */
  tone?: "stone" | "marble" | "wood" | "concrete" | "slate" | "clay" | "sand" | "warm" | "cream" | "ink" | "rust";
  /** Sub-label appended after the caption (e.g. article number). */
  label?: string | null;
  /** Small mono caption in the corner. */
  caption?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/** Material swatch placeholder — striped gradient with a mono caption. 11 tones. */
export function MatPlate(props: MatPlateProps): JSX.Element;
