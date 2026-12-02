import type { Room, Stat } from '@/types/game';

export const roomDetails: Record<Room, { title: string; tab: string; background: string; tile: string; description: string }> = {
  'living-room': { title: 'Living Room', tab: 'Home', background: '#FCEAD8', tile: '#FCE4E7', description: 'Tap for tricks. Drag to play.' },
  kitchen: { title: 'Kitchen', tab: 'Kitchen', background: '#FFF0D5', tile: '#FFF0D5', description: 'The kitchen is waiting for snack time.' },
  bathroom: { title: 'Bathroom', tab: 'Bath', background: '#DDF8F4', tile: '#DDF5F6', description: 'A little room for big bubbles.' },
  bedroom: { title: 'Bedroom', tab: 'Bed', background: '#EAE0FD', tile: '#EDE3FC', description: 'A cozy spot for sweet dreams.' },
  playground: { title: 'Playground', tab: 'Play', background: '#DDF5FF', tile: '#E7F2DF', description: 'A sunny spot to explore together.' },
};

export const statDetails: Record<Stat, { title: string; fill: string; tile: string; description: string; room: Room }> = {
  fullness: { title: 'Fullness', fill: '#E98075', tile: '#FDE6DD', description: 'Fullness shows how full your monster feels.', room: 'kitchen' },
  happiness: { title: 'Happiness', fill: '#D978A7', tile: '#F9E2EE', description: 'Tap your monster to give them a little happiness.', room: 'playground' },
  cleanliness: { title: 'Cleanliness', fill: '#62B4CE', tile: '#DBF3F7', description: 'Cleanliness shows how fresh your monster feels.', room: 'bathroom' },
  energy: { title: 'Energy', fill: '#E4AA4F', tile: '#FCEDCF', description: 'Energy shows how rested your monster feels.', room: 'bedroom' },
};
