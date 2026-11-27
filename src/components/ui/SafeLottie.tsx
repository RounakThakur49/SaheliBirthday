"use client";

import dynamic from "next/dynamic";
import type { LottieComponentProps } from "lottie-react";

const DynamicLottie = dynamic(() => import("lottie-react"), { ssr: false });

export function SafeLottie(props: LottieComponentProps) {
  return <DynamicLottie {...props} />;
}
