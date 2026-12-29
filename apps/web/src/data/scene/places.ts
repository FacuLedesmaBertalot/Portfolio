export type PlaceFrame = 'section' | 'stage';

export type StillFit = 'band' | 'strip' | 'tall';

export interface ScenePlaceEntry {
  id: string;
  section: string;
  frame: PlaceFrame;
  still: StillFit;
  covers?: boolean;
}

export const scenePlaces = [
  { id: 'mount-doom', section: 'hero', frame: 'section', still: 'band' },
  { id: 'barad-dur', section: 'about', frame: 'stage', still: 'strip' },
  { id: 'black-gate', section: 'stack', frame: 'stage', still: 'strip' },
  { id: 'minas-tirith', section: 'projects', frame: 'stage', still: 'strip', covers: true },
  { id: 'rivendel', section: 'certificates', frame: 'stage', still: 'strip', covers: true },
  { id: 'shire', section: 'contact', frame: 'stage', still: 'strip', covers: true },
] as const satisfies readonly ScenePlaceEntry[];

export const detailPlaces = [
  { id: 'minas-tirith', section: 'project', frame: 'stage', still: 'tall' },
] as const satisfies readonly ScenePlaceEntry[];

export type ScenePlaceId = (typeof scenePlaces)[number]['id'];
export type CameraMove = 'pull-back' | 'fly-in';
export const CAMERA_MOVE: CameraMove = 'pull-back';
