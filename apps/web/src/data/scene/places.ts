export type PlaceFrame = 'section' | 'stage';

export interface ScenePlaceEntry {
  id: string;
  section: string;
  frame: PlaceFrame;
  covers?: boolean;
}

export const scenePlaces = [
  { id: 'mount-doom', section: 'hero', frame: 'section' },
  { id: 'barad-dur', section: 'about', frame: 'stage' },
  { id: 'black-gate', section: 'stack', frame: 'stage' },
  { id: 'minas-tirith', section: 'projects', frame: 'stage', covers: true },
  { id: 'rivendel', section: 'certificates', frame: 'stage', covers: true },
  { id: 'shire', section: 'contact', frame: 'stage', covers: true },
] as const satisfies readonly ScenePlaceEntry[];

export const detailPlaces = [
  { id: 'minas-tirith', section: 'project', frame: 'stage' },
] as const satisfies readonly ScenePlaceEntry[];

export type ScenePlaceId = (typeof scenePlaces)[number]['id'];
export type CameraMove = 'pull-back' | 'fly-in';
export const CAMERA_MOVE: CameraMove = 'pull-back';
