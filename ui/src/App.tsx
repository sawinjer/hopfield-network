import { Box, Button, List, ListItem, Stack, Typography } from "@mui/material";
import { useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import init, { is_network_stable } from "../pkg";
import { DrawCanvas } from "./components/Canvas/Draw";
import { PreviewCanvas } from "./components/Canvas/Preview";
import { SaveMemmory } from "./components/SaveMemmory/SaveMemmory";
import { ThemePicker } from "./components/ThemePicker/ThemePicker";
import { useMemmories } from "./hooks/useMemmories";
import { ThemeProvider } from "./providers/ThemeProvider/ThemeProvider";

function App() {
  const [currentMemmory, setCurrentMemmory] = useState<
    Uint8Array | undefined
  >();
  const { memmories, setMemmories, network } = useMemmories();
  const [preview, setPreview] = useState<Uint8Array | undefined>();
  const runningTask = useRef<string | undefined>();

  const onDraw = async (state: Uint8Array) => {
    console.log("run");
    if (!network) {
      return;
    }

    await init();

    const taskId = uuidv4();
    runningTask.current = taskId;
    let next = is_network_stable(state, network.current);
    setPreview(next[1]);

    let maxSteps = 100;

    while (!next[0] || runningTask.current !== taskId) {
      maxSteps--;

      if (maxSteps <= 0) {
        break;
      }

      next = is_network_stable(next[1], network.current);

      setPreview(next[1]);
    }

    console.log("Done");
  };

  return (
    <ThemeProvider>
      <Box
        sx={{
          bgcolor: "background.default",
          color: "text.primary",
          minHeight: "100vh",
          width: "100%",
          flexDirection: "column",
          display: "flex",
          gap: 5,
        }}
      >
        <ThemePicker />
        <Box px={3} display="flex" gap={5}>
          <DrawCanvas onSave={setCurrentMemmory} onDraw={onDraw} />
          {preview && <PreviewCanvas dataToDisplay={preview} />}

          <SaveMemmory
            open={!!currentMemmory}
            usedNames={memmories.map((memmory) => memmory.name)}
            onSave={(name) => {
              if (!currentMemmory) {
                return;
              }

              setMemmories([...memmories, { name, data: currentMemmory }]);
              setCurrentMemmory(undefined);
            }}
            onClose={() => setCurrentMemmory(undefined)}
          />
        </Box>
        <Stack gap={2} px={3}>
          <Typography variant="h5">Saved memmories:</Typography>

          <List dense>
            {memmories.map((memmory) => {
              return (
                <ListItem
                  key={memmory.name}
                  sx={{ display: "flex", gap: 2, alignItems: "center" }}
                >
                  <PreviewCanvas scale={4} dataToDisplay={memmory.data} />
                  <Typography>{memmory.name}</Typography>
                  <Button
                    variant="contained"
                    onClick={() =>
                      setMemmories(
                        memmories.filter((mem) => mem.name !== memmory.name),
                      )
                    }
                    color="error"
                  >
                    Delete
                  </Button>
                </ListItem>
              );
            })}
          </List>
        </Stack>
      </Box>
    </ThemeProvider>
  );
}

export default App;
