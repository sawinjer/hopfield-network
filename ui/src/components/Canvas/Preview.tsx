import { Box } from "@mui/material";
import type React from "react";
import { useEffect, useRef } from "react";
import { BG_COLOR, COLOR, PIXELS, SCALE } from "./constants";

interface Props {
	scale?: number;
	dataToDisplay: Uint8Array;
}

export const PreviewCanvas: React.FC<Props> = (props) => {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);
	const scale = props.scale || SCALE;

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

		canvas.style.width = `${PIXELS * scale}px`;
		canvas.style.height = `${PIXELS * scale}px`;
		canvas.style.imageRendering = "pixelated";

		clearCanvas();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		const ctx = canvasRef.current?.getContext("2d");

		if (!ctx) {
			return;
		}

		const pixels = Array.from(props.dataToDisplay);

		for (let index = 1; index <= pixels.length; index++) {
			const pixel = pixels[index];

			if (!pixel) {
				continue;
			}

			const x = index % PIXELS;
			const y = Math.ceil(index / PIXELS);

			drawPixel(x, y, COLOR);
		}
	}, [props.dataToDisplay]);

	function drawPixel(x: number, y: number, fill: string) {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");

		if (!ctx) {
			return;
		}

		ctx.fillStyle = fill;
		ctx.fillRect(x, y, 1, 1);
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

	return (
		<Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
			<canvas
				ref={canvasRef}
				style={{
					touchAction: "none",
					border: "1px solid black",
				}}
			/>
		</Box>
	);
};
