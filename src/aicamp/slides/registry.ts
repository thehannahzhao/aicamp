import type { ComponentType } from 'react';
import type { AICampSlide } from '../types';
import OpeningSlide from './OpeningSlide';
import PhotoRecapSlide from './PhotoRecapSlide';
import AppreciationSlide from './AppreciationSlide';
import PartnerSlide from './PartnerSlide';
import QASlide from './QASlide';
import SpeakerSlide from './SpeakerSlide';

/** Slide type → component. Add new AICamp slide types here (and in types.ts). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const aicampSlides: Record<AICampSlide['type'], ComponentType<{ data: any }>> = {
  opening: OpeningSlide,
  photoRecap: PhotoRecapSlide,
  appreciation: AppreciationSlide,
  partner: PartnerSlide,
  qa: QASlide,
  speaker: SpeakerSlide,
};
