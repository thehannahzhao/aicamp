import { HashRouter, Routes, Route, useParams } from 'react-router-dom';
import { ThemeProvider } from './engine/ThemeContext';
import PresentationViewer from './engine/PresentationViewer';
import DeckViewer from './aicamp/DeckViewer';
import { currentEvent, events } from './content/events';
import { presentationConfig } from './config';
import { slidesEN } from './slides/slides-en';
import { slideComponents } from './slides/registry';

function EventRoute() {
  const { eventId } = useParams();
  const deck = events.find(e => e.id === eventId) ?? currentEvent;
  return <DeckViewer key={deck.id} deck={deck} />;
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<DeckViewer deck={currentEvent} />} />
        {/* Original AutoDeck sample deck, kept as a reference for the generic slide types */}
        <Route
          path="/autodeck-sample"
          element={
            <ThemeProvider>
              <PresentationViewer config={presentationConfig} slides={{ en: slidesEN }} slideComponents={slideComponents} />
            </ThemeProvider>
          }
        />
        <Route path="/:eventId" element={<EventRoute />} />
      </Routes>
    </HashRouter>
  );
}
