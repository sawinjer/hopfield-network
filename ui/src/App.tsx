import { Typography } from "@mui/material";
import { ThemeProvider } from "./providers/ThemeProvider/ThemeProvider.js";

function App() {
  return (
    <ThemeProvider>
      <Typography>Hello!</Typography>
    </ThemeProvider>
  );
}

export default App;
