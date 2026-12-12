import { buildCells, type Grid } from "../lib/bingo";
import { pickColor } from "../lib/colors";
import { loadGrids, saveGrids, uid } from "../lib/storage";
import { now } from "../lib/time";
import { navigate } from "../hooks/useHashRoute";
import { PreferencesButton } from "../components/Preferences";
import type { ThemePreference } from "../lib/theme";
import GridForm, { type GridFormValues } from "../components/GridForm";

interface Props {
  themePreference: ThemePreference;
  onThemePreferenceChange: (next: ThemePreference) => void;
}

export default function EditorView({ themePreference, onThemePreferenceChange }: Props) {
  function handleSubmit(values: GridFormValues) {
    const grids = loadGrids();
    const timestamp = now();
    const grid: Grid = {
      id: uid(),
      // Comme dans +1, une grille naît avec un nom par défaut ; le
      // renommage se fait ensuite depuis la modale Personnaliser.
      title: `Grille ${grids.length + 1}`,
      size: values.size,
      freeCenter: values.freeCenter,
      items: values.items,
      cells: buildCells(values.items, values.size, values.freeCenter),
      createdAt: timestamp,
      updatedAt: timestamp,
      color: pickColor(grids.length),
      winRule: values.winRule,
    };
    grids.push(grid);
    saveGrids(grids);
    navigate("home");
  }

  return (
    <>
      <header className="topbar">
        <button className="btn btn-ghost" onClick={() => navigate("home")}>
          ← Retour
        </button>
        <h1>Nouvelle grille</h1>
        <PreferencesButton theme={themePreference} onThemeChange={onThemePreferenceChange} />
      </header>

      <GridForm submitLabel="Générer la grille" onSubmit={handleSubmit} />
    </>
  );
}
