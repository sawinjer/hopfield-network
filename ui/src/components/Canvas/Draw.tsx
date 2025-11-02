import { Box, Button } from "@mui/material";
import type React from "react";
import { useEffect, useMemo, useRef } from "react";
import { debounce } from "../../utils/debounce";
import { BG_COLOR, COLOR, PIXELS, SCALE } from "./constants";

interface Props {
	onDraw: (data: Uint8Array) => void;
	onSave: (data: Uint8Array) => void;
}

export const DrawCanvas: React.FC<Props> = (props) => {
	const { onSave } = props;
	const canvasRef = useRef<HTMLCanvasElement | null>(null);
	const isDrawingRef = useRef(false);

	const getData = () => {
		const ctx = canvasRef.current?.getContext("2d");

		if (!ctx) {
			return;
		}

		const data = ctx.getImageData(0, 0, PIXELS, PIXELS).data;
		const list = [];
		for (let i = 0; i < data.length; i += 4) {
			const r = data[i];
			const g = data[i + 1];
			const b = data[i + 2];
			const avg = (r + g + b) / 3;
			list.push(avg < 128 ? 1 : 0);
		}

		return new Uint8Array(list);
	};

	const handleSave = () => {
		const data = getData();

		if (!data) {
			return;
		}

		clearCanvas();
		onSave(data);
	};

	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	const handleDraw = useMemo(() => {
		return debounce(() => {
			const data = getData();

			if (!data) {
				return;
			}

			props.onDraw(data);
		}, 300);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) {
			return;
		}

		const ctx = canvas.getContext("2d");
		if (!ctx) {
			return;
		}

		canvas.width = PIXELS;
		canvas.height = PIXELS;

		canvas.style.width = `${PIXELS * SCALE}px`;
		canvas.style.height = `${PIXELS * SCALE}px`;
		canvas.style.imageRendering = "pixelated";

		clearCanvas();

		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	function drawPixel(x: number, y: number, fill: string) {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");

		if (!ctx) {
			return;
		}

		ctx.fillStyle = fill;
		ctx.fillRect(x, y, 1, 1);
		handleDraw();
	}

	function clearCanvas() {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");

		if (!ctx) {
			return;
		}

		ctx.fillStyle = BG_COLOR;
		ctx.fillRect(0, 0, PIXELS, PIXELS);
	}

	const handlePointerDown = (e: React.PointerEvent | React.TouchEvent) => {
		isDrawingRef.current = true;
		paintFromEvent(e);
	};

	function handlePointerUp() {
		isDrawingRef.current = false;
	}

	const handlePointerMove = (e: React.PointerEvent | React.TouchEvent) => {
		if (!isDrawingRef.current) return;
		paintFromEvent(e);
	};

	const paintFromEvent = (e: React.PointerEvent | React.TouchEvent) => {
		const canvas = canvasRef.current;
		const rect = canvas?.getBoundingClientRect();

		if (!rect) {
			return;
		}

		const clientX = "clientX" in e ? e.clientX : e.touches?.[0]?.clientX;
		const clientY = "clientY" in e ? e.clientY : e.touches?.[0]?.clientY;
		const x = Math.floor(((clientX - rect.left) / rect.width) * PIXELS);
		const y = Math.floor(((clientY - rect.top) / rect.height) * PIXELS);
		if (x < 0 || y < 0 || x >= PIXELS || y >= PIXELS) return;
		drawPixel(x, y, COLOR);
	};

	return (
		<Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
			<canvas
				ref={canvasRef}
				onPointerDown={handlePointerDown}
				onPointerUp={handlePointerUp}
				onPointerLeave={handlePointerUp}
				onPointerMove={handlePointerMove}
				onTouchStart={handlePointerDown}
				onTouchEnd={handlePointerUp}
				onTouchMove={handlePointerMove}
				style={{
					touchAction: "none",
					cursor: "crosshair",
					border: "1px solid black",
				}}
			/>
			<Box gap={2} display="flex">
				<Button variant="outlined" onClick={clearCanvas}>
					Clear
				</Button>
				<Button variant="outlined" onClick={handleSave}>
					Save
				</Button>
			</Box>
		</Box>
	);
};
