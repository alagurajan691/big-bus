import { useState, useRef, useCallback } from 'react';

interface ViewBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface UsePanAndZoomProps {
  initialWidth: number;
  initialHeight: number;
  zoomFactor?: number;
}

export const usePanAndZoom = ({ initialWidth, initialHeight, zoomFactor = 0.1 }: UsePanAndZoomProps) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const startPoint = useRef({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);

  const [viewBox, setViewBox] = useState<ViewBox>({
    x: 0,
    y: 0,
    width: initialWidth,
    height: initialHeight,
  });

  const getSVGPoint = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());
    return { x: svgP.x, y: svgP.y };
  };

  const onMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    e.preventDefault();
    setIsPanning(true);
    startPoint.current = getSVGPoint(e.clientX, e.clientY);
  };

  const onMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isPanning) return;
    e.preventDefault();
    const currentPoint = getSVGPoint(e.clientX, e.clientY);
    const dx = currentPoint.x - startPoint.current.x;
    const dy = currentPoint.y - startPoint.current.y;
    setViewBox(v => ({ ...v, x: v.x - dx, y: v.y - dy }));
  };

  const onMouseUp = () => setIsPanning(false);
  const onMouseLeave = () => setIsPanning(false);

  const onWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const { x, y } = getSVGPoint(e.clientX, e.clientY);
    const delta = e.deltaY > 0 ? 1 + zoomFactor : 1 - zoomFactor;
    
    const newWidth = viewBox.width * delta;
    const newHeight = viewBox.height * delta;
    const newX = viewBox.x + (x - viewBox.x) * (1 - delta);
    const newY = viewBox.y + (y - viewBox.y) * (1 - delta);

    setViewBox({ x: newX, y: newY, width: newWidth, height: newHeight });
  };
  
  const zoom = (delta: number) => {
    const newWidth = viewBox.width * delta;
    const newHeight = viewBox.height * delta;
    const newX = viewBox.x + (viewBox.width - newWidth) / 2;
    const newY = viewBox.y + (viewBox.height - newHeight) / 2;
    setViewBox({ x: newX, y: newY, width: newWidth, height: newHeight });
  }

  const zoomIn = () => zoom(1 - zoomFactor);
  const zoomOut = () => zoom(1 + zoomFactor);
  
  const reset = useCallback(() => {
    setViewBox({
      x: 0,
      y: 0,
      width: initialWidth,
      height: initialHeight,
    });
  }, [initialWidth, initialHeight]);

  const panHandlers = {
    ref: svgRef,
    onMouseDown,
    onMouseMove,
    onMouseUp,
    onMouseLeave,
    onWheel,
  };

  return {
    viewBox: `${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`,
    panHandlers,
    reset,
    zoomIn,
    zoomOut,
    isPanning
  };
};