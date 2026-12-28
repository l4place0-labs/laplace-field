import { createRenderer, type Command } from './renderer';

const canvas = new OffscreenCanvas(1, 1);
const worker = self as unknown as {
  postMessage: (bitmap: ImageBitmap, transfer: Transferable[]) => void;
};
const engine = createRenderer(canvas, () => {
  const frame = canvas.transferToImageBitmap();
  worker.postMessage(frame, [frame]);
});
self.onmessage = ({ data }: MessageEvent<Command>) => engine.dispatch(data);
